// Wires the parts together.
const vscode = require('vscode');
const { settings } = require('./lib/config.js');
const { VIEW, createView } = require('./lib/view.js');
const { createJobs } = require('./lib/jobs.js');
const { registerCommands } = require('./lib/commands.js');
const { createTriggers } = require('./lib/triggers/index.js');

/** Once per installation: open his section under the file explorer, which VS Code would leave folded. */
async function introduce({ globalState }) {
  if (globalState.get('introduced')) return;
  await globalState.update('introduced', true);
  await vscode.commands.executeCommand(`${VIEW}.focus`, { preserveFocus: true });
}

function activate(context) {
  const view = createView(context.extensionUri, () => ({
    type: 'state',
    hasTerminal: vscode.window.terminals.some((t) => !t.creationOptions.hideFromUser),
    focused: vscode.window.state.focused,
    ...settings(),
    jobs: jobs.running(),
    resting: triggers.resting(),
  }));
  const jobs = createJobs(view.post);
  const triggers = createTriggers({ vscode, context, jobs, post: view.post });

  context.subscriptions.push(
    view.registration,
    ...jobs.disposables,
    ...triggers.disposables,
    ...registerCommands(view),
    vscode.window.onDidChangeWindowState(({ focused }) => view.post({ type: 'focus', focused })),
    vscode.window.onDidOpenTerminal(view.refresh),
    vscode.window.onDidCloseTerminal(view.refresh),
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && view.refresh()),
  );
  introduce(context).catch(() => {});
}

module.exports = { activate };
