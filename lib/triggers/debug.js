// The debugger stopping at a breakpoint.
module.exports = ({ vscode, emit }) => ({
  disposables: [
    vscode.debug.registerDebugAdapterTrackerFactory('*', {
      createDebugAdapterTracker: () => ({
        onDidSendMessage: (m) => {
          if (m.type === 'event' && m.event === 'stopped' && /breakpoint/.test(m.body?.reason)) emit('breakpoint', 5);
        },
      }),
    }),
  ],
});
