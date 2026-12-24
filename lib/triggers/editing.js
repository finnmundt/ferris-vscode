// Saving, pasting, undoing, many cursors and risky Rust in the editor. Text is looked at here and not kept.
const PASTE_LINES = 30;
const STEPS = 5; // this many undos or redos ...
const WITHIN = 8000; // ... in this many ms
const MANY = 3; // cursors

/** Does the text left of the cursor end in something worth a warning? */
const risky = (before) => /(\bunsafe|\.unwrap\(\)?|\btodo!\(\)?)$/.test(before);

/** VS Code has no paste event: one edit that adds many lines is the closest sign. */
function bigInsert(changes) {
  if (changes.length !== 1) return false;
  const { text, range } = changes[0];
  return text.split('\n').length - 1 - (range.end.line - range.start.line) >= PASTE_LINES;
}

module.exports = ({ vscode, emit }) => {
  /** Emits `id` after several steps in a short time. */
  const spree = (id) => {
    let steps = [];
    return () => {
      const now = Date.now();
      steps = [...steps.filter((at) => now - at < WITHIN), now];
      if (steps.length < STEPS) return;
      steps = [];
      emit(id, 60);
    };
  };
  const undone = spree('undo');
  const redone = spree('redo');
  return {
    disposables: [
      vscode.workspace.onWillSaveTextDocument((e) => e.reason === vscode.TextDocumentSaveReason.Manual && emit('nod', 20)),
      vscode.workspace.onDidChangeTextDocument(({ document, contentChanges, reason }) => {
        if (document !== vscode.window.activeTextEditor?.document || !contentChanges.length) return;
        if (reason) return reason === vscode.TextDocumentChangeReason.Undo ? undone() : redone();
        // a reload from disk leaves the document clean
        if (document.isDirty && bigInsert(contentChanges)) return emit('paste', 30);
        const { text, range } = contentChanges[0];
        if (document.languageId !== 'rust' || !text || text.length > 12 || text.includes('\n')) return;
        if (risky(document.lineAt(range.start.line).text.slice(0, range.start.character + text.length))) emit('riskyWord', 60);
      }),
      vscode.window.onDidChangeTextEditorSelection(({ selections }) => selections.length >= MANY && emit('multicursor', 120)),
    ],
  };
};
module.exports.risky = risky;
module.exports.bigInsert = bigInsert;
