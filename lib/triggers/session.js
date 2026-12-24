// Stepping away, coming back, and working for a long stretch.
const AWAY_AFTER = 5 * 60000; // without any sign of you
const STRETCH_AFTER = 60 * 60000; // without a break

module.exports = ({ vscode, emit }) => {
  let away = false;
  let since = Date.now(); // start of the current sitting
  let timer;

  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (vscode.window.state.active) return arm(); // reading or scrolling still counts
      away = true;
      emit('dozing');
    }, AWAY_AFTER);
  };

  const here = () => {
    arm();
    if (!away) return;
    away = false;
    since = Date.now();
    emit('wake');
  };

  const clock = setInterval(() => {
    if (away || Date.now() - since < STRETCH_AFTER) return;
    since = Date.now();
    emit('takeBreak');
  }, 60000);

  arm();
  return {
    resting: () => (away ? 'dozing' : null),
    disposables: [
      vscode.window.onDidChangeWindowState((state) => (state.active ? here() : arm())),
      vscode.window.onDidChangeTextEditorSelection(here),
      vscode.window.onDidChangeActiveTextEditor(here),
      vscode.window.onDidStartTerminalShellExecution(here),
      { dispose: () => { clearTimeout(timer); clearInterval(clock); } },
    ],
  };
};
