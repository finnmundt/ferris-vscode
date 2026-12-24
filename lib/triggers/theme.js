// Switching between dark and light colour themes.
module.exports = ({ vscode, emit }) => {
  const light = (theme) => theme.kind === vscode.ColorThemeKind.Light || theme.kind === vscode.ColorThemeKind.HighContrastLight;
  let was = light(vscode.window.activeColorTheme);
  return {
    disposables: [
      vscode.window.onDidChangeActiveColorTheme((theme) => {
        const is = light(theme);
        if (is !== was) emit(is ? 'lightTheme' : 'darkTheme', 5);
        was = is;
      }),
    ],
  };
};
