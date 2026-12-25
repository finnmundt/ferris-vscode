// Wires the parts together.
const vscode = require('vscode');
const { settings } = require('./lib/config.js');
const { VIEW, createView } = require('./lib/view.js');
const { createJobs } = require('./lib/jobs.js');
const { registerCommands } = require('./lib/commands.js');
const { createTriggers } = require('./lib/triggers/index.js');

/** Once per workspace: open his section, which VS Code folds at first. From then on it remembers how you leave it. */
// shortcut: a hidden section comes back in the next new workspace, until VS Code lets extensions see that it is hidden
async function unfold({ workspaceState }) {
  if (workspaceState.get('unfolded')) return;
  await workspaceState.update('unfolded', true);
  await vscode.commands.executeCommand(`${VIEW}.focus`, { preserveFocus: true });
}

function activate(context) {
  const view = createView(context.extensionUri, () => ({
    type: 'state',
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
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && view.refresh()),
  );
  unfold(context).catch(() => {});
}

module.exports = { activate };
