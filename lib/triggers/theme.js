// Switching from a dark colour theme to a light one.
module.exports = ({ vscode, emit }) => {
  const light = (theme) => theme.kind === vscode.ColorThemeKind.Light || theme.kind === vscode.ColorThemeKind.HighContrastLight;
  let was = light(vscode.window.activeColorTheme);
  return {
    disposables: [
      vscode.window.onDidChangeActiveColorTheme((theme) => {
        if (light(theme) && !was) emit('lightTheme', 5);
        was = light(theme);
      }),
    ],
  };
};
