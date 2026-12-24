// Opening Cargo.toml, a README or a file with secrets, and creating, renaming or deleting files from within VS Code.
module.exports = ({ vscode, emit }) => ({
  disposables: [
    vscode.window.onDidChangeActiveTextEditor((editor) => {
      const name = editor?.document.uri.path.split('/').pop();
      // a long cooldown, so switching between tabs does not set it off again and again
      if (name === 'Cargo.toml') emit('openManifest', 300);
      else if (/^readme(\.\w+)?$/i.test(name || '')) emit('openReadme', 300);
      else if (/^\.env(\.\w+)?$/.test(name || '')) emit('secrets', 300);
    }),
    vscode.workspace.onDidCreateFiles(() => emit('created', 5)),
    vscode.workspace.onDidRenameFiles(() => emit('renamed', 5)),
    vscode.workspace.onDidDeleteFiles(() => emit('deleted', 5)),
  ],
});
