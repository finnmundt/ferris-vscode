// Saving, pasting, undoing and typing risky Rust in the editor. Text is looked at here and not kept.
const PASTE_LINES = 30;
const UNDOS = 5; // within UNDO_WINDOW
const UNDO_WINDOW = 8000;

/** Does the text left of the cursor end in something worth a warning? */
const risky = (before) => /(\bunsafe|\.unwrap\(\)?|\btodo!\(\)?)$/.test(before);

/** VS Code has no paste event: one edit that adds many lines is the closest sign. */
function bigInsert(changes) {
  if (changes.length !== 1) return false;
  const { text, range } = changes[0];
  return text.split('\n').length - 1 - (range.end.line - range.start.line) >= PASTE_LINES;
}

module.exports = ({ vscode, emit }) => {
  let undos = [];
  return {
    disposables: [
      vscode.workspace.onWillSaveTextDocument((e) => e.reason === vscode.TextDocumentSaveReason.Manual && emit('nod', 20)),
      vscode.workspace.onDidChangeTextDocument(({ document, contentChanges, reason }) => {
        if (document !== vscode.window.activeTextEditor?.document || !contentChanges.length) return;
        if (reason === vscode.TextDocumentChangeReason.Undo) {
          const now = Date.now();
          undos = [...undos.filter((at) => now - at < UNDO_WINDOW), now];
          if (undos.length >= UNDOS) {
            undos = [];
            emit('undo', 60);
          }
          return;
        }
        if (reason !== undefined) return; // redo
        // a reload from disk leaves the document clean
        if (document.isDirty && bigInsert(contentChanges)) return emit('paste', 30);
        const { text, range } = contentChanges[0];
        if (document.languageId !== 'rust' || !text || text.length > 12 || text.includes('\n')) return;
        if (risky(document.lineAt(range.start.line).text.slice(0, range.start.character + text.length))) emit('riskyWord', 60);
      }),
    ],
  };
};
module.exports.risky = risky;
module.exports.bigInsert = bigInsert;
