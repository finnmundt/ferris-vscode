// Setting breakpoints, and the debugger starting, stopping at one and ending.
const LOADING = 3000; // VS Code reports the breakpoints of last time as new ones at first

module.exports = ({ vscode, emit }) => {
  const openedAt = Date.now();
  return { disposables: [
    vscode.debug.onDidChangeBreakpoints(({ added }) => added.length === 1 && Date.now() - openedAt > LOADING && emit('breakpointSet', 60)),
    // a session can start others of its own
    vscode.debug.onDidStartDebugSession((session) => session.parentSession || emit('debugStart', 10)),
    vscode.debug.onDidTerminateDebugSession((session) => session.parentSession || emit('debugStop', 10)),
    vscode.debug.registerDebugAdapterTrackerFactory('*', {
      createDebugAdapterTracker: () => ({
        onDidSendMessage: (m) => {
          if (m.type === 'event' && m.event === 'stopped' && /breakpoint/.test(m.body?.reason)) emit('breakpoint', 5);
        },
      }),
    }),
  ] };
};
