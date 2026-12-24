// Stepping away, coming back, and working for a long stretch.
const AWAY_AFTER = 5 * 60000; // without any sign of you
const STRETCH_AFTER = 60 * 60000; // without a break

module.exports = ({ vscode, emit }) => {
  let away = false;
  let since = Date.now(); // start of the current sitting
  let seen = since; // the last sign of you
  let timer;

  // One timer that looks at `seen` when it runs out, instead of a new timer for every key you press.
  const check = () => {
    const now = Date.now();
    if (vscode.window.state.active) seen = now; // reading or scrolling still counts
    if (now - seen >= AWAY_AFTER) {
      away = true;
      emit('dozing');
    } else {
      timer = setTimeout(check, seen + AWAY_AFTER - now);
      if (now - since >= STRETCH_AFTER) stretch(now);
    }
  };
  const stretch = (now) => {
    since = now;
    emit('takeBreak');
  };

  const here = () => {
    seen = Date.now();
    if (!away) return;
    away = false;
    since = seen;
    emit('wake');
    check();
  };

  check();
  return {
    resting: () => (away ? 'dozing' : null),
    disposables: [
      vscode.window.onDidChangeWindowState((state) => {
        if (state.active) here();
        else seen = Date.now();
      }),
      vscode.window.onDidChangeTextEditorSelection(here),
      vscode.window.onDidChangeActiveTextEditor(here),
      vscode.window.onDidStartTerminalShellExecution(here),
      { dispose: () => clearTimeout(timer) },
    ],
  };
};
