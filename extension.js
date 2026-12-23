const vscode = require('vscode');
const crypto = require('node:crypto');
const { parseCommand, progressReader, stateFor } = require('./lib/cargo.js');

const VIEW = 'ferris.home';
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
  return {
    type: 'state',
    hasTerminal: visibleTerminals().length > 0,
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
<body data-vscode-context='${context}'>
<canvas id="ferris" aria-label="Ferris the Rust crab" hidden></canvas>
<div id="hit" hidden></div>
<div id="bubble" hidden></div>
<script type="module" nonce="${nonce}" src="${uri('main.js')}"></script>
</body>
</html>`;
}

/**
 * Moves Ferris on top of the terminal the first time there is one: the panel is right-aligned, so the
 * right-hand sidebar ends exactly at its top edge, and his column is opened. Done once, then yours to change.
 */
async function settle(context) {
  if (context.workspaceState.get('settled') || !visibleTerminals().length) return;
  if (!context.globalState.get('aligned')) {
    await context.globalState.update('aligned', true);
    await vscode.commands.executeCommand('workbench.action.alignPanelRight');
  }
  await vscode.commands.executeCommand(`${VIEW}.focus`, { preserveFocus: true });
}

function setSize(value) {
  const next = Math.min(MAX, Math.max(MIN, value));
  return config().update('size', next, vscode.ConfigurationTarget.Global);
}

const toggle = (key, current) => config().update(key, !current, vscode.ConfigurationTarget.Global);

function activate(context) {
  const root = vscode.Uri.joinPath(context.extensionUri, 'media', 'webview');

  const provider = {
    resolveWebviewView(resolved) {
      view = resolved;
      resolved.webview.options = { enableScripts: true, localResourceRoots: [root] };
      resolved.webview.onDidReceiveMessage((message) => message.type === 'ready' && refresh());
      resolved.onDidDispose(() => (view = undefined));
      resolved.webview.html = html(resolved.webview, root);
      context.workspaceState.update('settled', true);
    },
  };

  // the view can only be opened while the terminal is on screen, so try again until it worked once
  const trySettle = () => setTimeout(() => settle(context).then(undefined, () => {}), 800);

  const command = (name, run) => vscode.commands.registerCommand(`ferris.${name}`, run);
  const act = (action) => () => post({ type: 'do', action });

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(VIEW, provider),
    // stands in for Ferris while the terminal is hidden; its welcome text comes from package.json
    vscode.window.createTreeView('ferris.away', { treeDataProvider: { getChildren: () => [], getTreeItem: (item) => item } }),
    vscode.window.onDidOpenTerminal(() => { refresh(); trySettle(); }),
    vscode.window.onDidCloseTerminal((terminal) => { closed(terminal); refresh(); }),
    vscode.window.onDidChangeActiveTerminal(() => { refresh(); trySettle(); }),
    vscode.window.onDidChangeTerminalState(trySettle),
    vscode.window.onDidStartTerminalShellExecution(started),
    vscode.window.onDidEndTerminalShellExecution(ended),
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && refresh()),
    command('show', () => vscode.commands.executeCommand(`${VIEW}.focus`)),
    command('trick', act('trick')),
    command('greet', act('greet')),
    command('nap', act('nap')),
    command('toggleRoam', () => toggle('roam', config().get('roam') !== false)),
    command('toggleBubbles', () => toggle('speechBubbles', config().get('speechBubbles') === true)),
    command('bigger', () => setSize(size() + 0.5)),
    command('smaller', () => setSize(size() - 0.5)),
    ...Object.entries(SIZES).map(([name, value]) => command(`size.${name}`, () => setSize(value)))
  );
  trySettle();
}

module.exports = { activate, deactivate() {} };
