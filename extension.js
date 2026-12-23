const vscode = require('vscode');
const crypto = require('node:crypto');

const VIEW = 'ferris.view';
const SIZES = { tiny: 1, small: 1.5, medium: 2, large: 3, huge: 4, giant: 5 };
const MIN = 1;
const MAX = 5;

let view;

const config = () => vscode.workspace.getConfiguration('ferris');
const size = () => Math.min(MAX, Math.max(MIN, Number(config().get('size')) || 2));
const visibleTerminals = () => vscode.window.terminals.filter((t) => !t.creationOptions.hideFromUser);

function state() {
  const terminals = visibleTerminals();
  const active = vscode.window.activeTerminal;
  return {
    type: 'state',
    hasTerminal: terminals.length > 0,
    terminalName: (terminals.includes(active) ? active : terminals[0])?.name,
    size: size(),
    roam: config().get('roam') !== false,
  };
}

const post = (message) => view?.webview.postMessage(message);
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

function setSize(value) {
  const next = Math.min(MAX, Math.max(MIN, value));
  return config().update('size', next, vscode.ConfigurationTarget.Global);
}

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
    vscode.window.onDidCloseTerminal(refresh),
    vscode.window.onDidChangeActiveTerminal(refresh),
    vscode.window.onDidChangeTerminalState(refresh),
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && refresh()),
    command('show', () => vscode.commands.executeCommand(`${VIEW}.focus`)),
    command('trick', act('trick')),
    command('greet', act('greet')),
    command('nap', act('nap')),
    command('toggleRoam', () => config().update('roam', config().get('roam') === false, vscode.ConfigurationTarget.Global)),
    command('bigger', () => setSize(size() + 0.5)),
    command('smaller', () => setSize(size() - 0.5)),
    ...Object.entries(SIZES).map(([name, value]) => command(`size.${name}`, () => setSize(value)))
  );

  // VS Code adds new sidebar sections collapsed: open ours once, so installing is all there is to do.
  if (!context.globalState.get('introduced')) {
    context.globalState.update('introduced', true);
    vscode.commands.executeCommand(`${VIEW}.focus`, { preserveFocus: true });
  }
}

module.exports = { activate, deactivate() {} };
