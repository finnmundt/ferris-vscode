// Installing, removing, enabling or disabling an extension.
module.exports = ({ vscode, emit }) => ({
  disposables: [vscode.extensions.onDidChange(() => emit('gadget', 30))],
});
