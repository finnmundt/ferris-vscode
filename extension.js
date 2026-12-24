// Wires the parts together.
const vscode = require('vscode');
const { settings } = require('./lib/config.js');
const { VIEW, createView } = require('./lib/view.js');
const { createJobs } = require('./lib/jobs.js');
const { registerCommands } = require('./lib/commands.js');
const { createTriggers } = require('./lib/triggers/index.js');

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

function activate(context) {
  let jobs;
  let triggers;
  const view = createView(context.extensionUri, () => ({
    type: 'state',
    hasTerminal: vscode.window.terminals.some((t) => !t.creationOptions.hideFromUser),
    ...settings(),
    job: jobs.latest(),
    resting: triggers.resting(),
  }));
  jobs = createJobs(view.post);
  triggers = createTriggers({ vscode, context, jobs, post: view.post });

  context.subscriptions.push(
    view.registration,
    ...jobs.disposables,
    ...triggers.disposables,
    ...registerCommands(view, VIEW),
    vscode.window.onDidOpenTerminal(view.refresh),
    vscode.window.onDidCloseTerminal(view.refresh),
    vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration('ferris') && view.refresh())
  );
  comeHome(context).then(undefined, () => {});
}

module.exports = { activate, deactivate() {} };
