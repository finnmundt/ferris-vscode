// His box under the file explorer: the webview, and messages to it.
const vscode = require('vscode');
const crypto = require('node:crypto');
const { page } = require('./page.js');
const { createHeld } = require('./held.js');

const VIEW = 'ferris.view';

function html(webview, root) {
  const uri = (file) => webview.asWebviewUri(vscode.Uri.joinPath(root, file));
  const nonce = crypto.randomBytes(16).toString('base64');
  const csp = `default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'nonce-${nonce}'; style-src ${webview.cspSource};`;
  return page({ csp, nonce, script: uri('webview.js'), style: uri('webview.css') });
}

/** `state()` is sent whenever the page is (re)built and on every `refresh()`. */
function createView(extensionUri, state) {
  const root = vscode.Uri.joinPath(extensionUri, 'dist');
  const held = createHeld();
  let view;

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
      resolved.webview.onDidReceiveMessage((message) => message?.type === 'ready' && ready());
      resolved.onDidDispose(() => (view = undefined));
      resolved.webview.html = html(resolved.webview, root);
    },
  });
  return { post, refresh, registration };
}

module.exports = { VIEW, createView };
