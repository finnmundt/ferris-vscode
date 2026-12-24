// His box under the file explorer: the webview, its page, and messages to it.
const vscode = require('vscode');
const crypto = require('node:crypto');
const { createHeld } = require('./held.js');

const VIEW = 'ferris.view';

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
<script type="module" nonce="${nonce}" src="${uri('main.js')}"></script>
</body>
</html>`;
}

/** `state()` is sent whenever the page is (re)built and on every `refresh()`. */
function createView(extensionUri, state) {
  const root = vscode.Uri.joinPath(extensionUri, 'media', 'webview');
  let view;
  const held = createHeld();
  const post = (message) => {
    if (message.type === 'event' && !view?.visible) held.add(message);
    else view?.webview.postMessage(message);
  };
  const refresh = () => post(state());
  // the page is rebuilt each time the view comes back, and says so
  const ready = () => {
    refresh();
    held.take().forEach(post);
  };
  const registration = vscode.window.registerWebviewViewProvider(VIEW, {
    resolveWebviewView(resolved) {
      view = resolved;
      resolved.webview.options = { enableScripts: true, localResourceRoots: [root] };
      resolved.webview.onDidReceiveMessage((message) => message.type === 'ready' && ready());
      resolved.onDidDispose(() => (view = undefined));
      resolved.webview.html = html(resolved.webview, root);
    },
  });
  return { post, refresh, registration };
}

module.exports = { VIEW, createView };
