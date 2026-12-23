const vscode = require('vscode');
const crypto = require('node:crypto');
const { parseCommand, progressReader, stateFor } = require('./lib/cargo.js');

const VIEW = 'ferris.view';
const SIZES = { tiny: 1, small: 1.5, medium: 2, large: 3, huge: 4, giant: 5 };
const MIN = 1;
const MAX = 5;

let view;

const config = () => vscode.workspace.getConfiguration('ferris');
const size = () => Math.min(MAX, Math.max(MIN, Number(config().get('size')) || 2));
const visibleTerminals = () => vscode.window.terminals.filter((t) => !t.creationOptions.hideFromUser);
const post = (message) => view?.webview.postMessage(message);

// ---------- cargo commands ----------

const jobs = new Map(); // shell execution -> { job, terminal }
let lastId = 0;
const latestJob = () => [...jobs.values()].pop()?.job;

function started({ terminal, execution }) {
  const command = parseCommand(execution.commandLine.value);
  if (!command) return;
  const job = { id: ++lastId, kind: command.kind, state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
  jobs.set(execution, { job, terminal });
  post({ type: 'job', job });

  const feed = progressReader(job);
  (async () => {
    let sent = 0;
    for await (const chunk of execution.read()) {
      if (feed(chunk) && jobs.has(execution) && Date.now() - sent > 150) {
        sent = Date.now();
        post({ type: 'job', job });
      }
    }
  })().then(undefined, () => {}); // no output means no progress bar, nothing worse
}

function ended({ execution, exitCode }) {
  const entry = jobs.get(execution);
  if (!entry) return;
  // the last lines of output can arrive a moment after the command is over
  setTimeout(() => {
    if (!jobs.delete(execution)) return;
    post({ type: 'job', job: { ...entry.job, state: stateFor(exitCode) } });
    setTimeout(() => latestJob() && post({ type: 'job', job: latestJob() }), 6500);
  }, 200);
}

function closed(terminal) {
  for (const [execution, entry] of jobs) {
    if (entry.terminal !== terminal) continue;
    jobs.delete(execution);
    post({ type: 'job', job: latestJob() || null });
  }
}

// ---------- the view ----------

function state() {
  const terminals = visibleTerminals();
  const active = vscode.window.activeTerminal;
  return {
    type: 'state',
    hasTerminal: terminals.length > 0,
    terminalName: (terminals.includes(active) ? active : terminals[0])?.name,
    size: size(),
    roam: config().get('roam') !== false,
    bubbles: config().get('speechBubbles') === true,
    job: latestJob(),
  };
}

const refresh = () => post(state());

function html(webview, root) {
  const uri = (file) => webview.asWebviewUri(vscode.Uri.joinPath(root, file));
  const nonce = crypto.randomBytes(16).toString('base64');
  const context = JSON.stringify({ preventDefaultContextMenuItems: true });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${webview.cspSource} 'nonce-${nonce}'; style-src ${webview.cspSource} 'unsafe-inline';">
<link rel="stylesheet" href="${uri('style.css')}">
</head>
<body class="empty" data-vscode-context='${context}'>
<div id="hint">Open a terminal and Ferris will drop by.</div>
<canvas id="ferris" aria-label="Ferris the Rust crab" hidden></canvas>
<div id="hit" hidden></div>
<div id="bubble" hidden></div>
<div id="ledge" title="Focus the terminal">
  <span class="prompt">&gt;_</span><span class="name"></span><span class="caret"></span><span class="tag">FERRIS</span>
</div>
<script type="module" nonce="${nonce}" src="${uri('main.js')}"></script>
</body>
</html>`;
}

/**
 * Once per installation: open his section under the file explorer, where VS Code would otherwise leave
 * it folded. Version 1.1 had moved him next to the terminal and right-aligned the panel; undo that.
 */
async function comeHome(context) {
  if (context.globalState.get('home-1.2')) return;
  await context.globalState.update('home-1.2', true);
  if (context.globalState.get('aligned')) {
    await context.globalState.update('aligned', undefined);
    await vscode.commands.executeCommand('workbench.action.alignPanelCenter');
  }
  await vscode.commands.executeCommand(`${VIEW}.focus`, { preserveFocus: true });
}

function setSize(value) {
  const next = Math.min(MAX, Math.max(MIN, value));
  return config().update('size', next, vscode.ConfigurationTarget.Global);
}

const set = (key, value) => config().update(key, value, vscode.ConfigurationTarget.Global);

function activate(context) {
  const root = vscode.Uri.joinPath(context.extensionUri, 'media', 'webview');

  const provider = {
    resolveWebviewView(resolved) {
      view = resolved;
      resolved.webview.options = { enableScripts: true, localResourceRoots: [root] };
      resolved.webview.onDidReceiveMessage((message) => {
        if (message.type === 'ready') refresh();
        if (message.type === 'focusTerminal') vscode.commands.executeCommand('workbench.action.terminal.focus');
      });
      resolved.onDidDispose(() => (view = undefined));
      resolved.webview.html = html(resolved.webview, root);
    },
  };

  const command = (name, run) => vscode.commands.registerCommand(`ferris.${name}`, run);
  const act = (action) => () => post({ type: 'do', action });

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(VIEW, provider),
    // a new terminal gets its shell name a moment after it opens, and there is no event for that
    vscode.window.onDidOpenTerminal(() => { refresh(); setTimeout(refresh, 1500); }),
    vscode.window.onDidCloseTerminal((terminal) => { closed(terminal); refresh(); }),
    vscode.window.onDidChangeActiveTerminal(refresh),
    vscode.window.onDidChangeTerminalState(refresh),
    vscode.window.onDidStartTerminalShellExecution(started),
    vscode.window.onDidEndTerminalShellExecution(ended),
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && refresh()),
    command('show', () => vscode.commands.executeCommand(`${VIEW}.focus`)),
    command('trick', act('trick')),
    command('greet', act('greet')),
    command('nap', act('nap')),
    // two commands per switch, so the menu can name what a click will do
    command('walkingOn', () => set('roam', true)),
    command('walkingOff', () => set('roam', false)),
    command('bubblesOn', () => set('speechBubbles', true)),
    command('bubblesOff', () => set('speechBubbles', false)),
    command('bigger', () => setSize(size() + 0.5)),
    command('smaller', () => setSize(size() - 0.5)),
    ...Object.entries(SIZES).map(([name, value]) => command(`size.${name}`, () => setSize(value)))
  );
  comeHome(context).then(undefined, () => {});
}

module.exports = { activate, deactivate() {} };
