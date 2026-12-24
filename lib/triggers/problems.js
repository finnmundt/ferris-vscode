// Errors in the Problems panel: the first one appearing, the last one going away.
const SETTLE = 3000; // diagnostics flicker while you type

module.exports = ({ vscode, emit }) => {
  const any = () => vscode.languages.getDiagnostics().some(([, list]) => list.some((d) => d.severity === vscode.DiagnosticSeverity.Error));
  let had = any();
  let changed; // when the diagnostics last did
  let timer = null;
  // looks again until nothing has changed for a while, instead of starting a new timer for every change
  const settle = () => {
    const rest = changed + SETTLE - Date.now();
    timer = rest > 0 ? setTimeout(settle, rest) : null;
    if (timer) return;
    const has = any();
    if (has !== had) emit(has ? 'errors' : 'errorsFixed', 20);
    had = has;
  };
  return {
    disposables: [
      vscode.languages.onDidChangeDiagnostics(() => {
        changed = Date.now();
        timer ??= setTimeout(settle, SETTLE);
      }),
      { dispose: () => clearTimeout(timer) },
    ],
  };
};
