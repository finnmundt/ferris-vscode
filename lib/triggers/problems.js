// Errors in the Problems panel: the first one appearing, the last one going away.
const SETTLE = 3000; // diagnostics flicker while you type

module.exports = ({ vscode, emit }) => {
  const any = () => vscode.languages.getDiagnostics().some(([, list]) => list.some((d) => d.severity === vscode.DiagnosticSeverity.Error));
  let had = any();
  let timer;
  return {
    disposables: [
      vscode.languages.onDidChangeDiagnostics(() => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const has = any();
          if (has !== had) emit(has ? 'errors' : 'errorsFixed', 20);
          had = has;
        }, SETTLE);
      }),
      { dispose: () => clearTimeout(timer) },
    ],
  };
};
