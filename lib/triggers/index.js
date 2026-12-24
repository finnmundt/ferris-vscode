// What Ferris notices in VS Code. Each file here pairs with media/webview/animations/events/<same name>.js
// and calls `emit(id, cooldownSeconds)` with an animation id from that file.
const FILES = ['problems', 'git', 'debug', 'session', 'editing', 'files', 'theme', 'builds'];

/** `tools` is { vscode, context, jobs, post }. */
function createTriggers(tools) {
  const last = new Map();
  const emit = (id, cooldown = 0) => {
    const now = Date.now();
    if (now - (last.get(id) ?? -Infinity) < cooldown * 1000) return;
    last.set(id, now);
    tools.post({ type: 'event', id });
  };
  const all = FILES.map((name) => require(`./${name}.js`)({ ...tools, emit }));
  return {
    disposables: all.flatMap((t) => t.disposables),
    /** The animation that should replace idling right now, if any. */
    resting: () => all.map((t) => t.resting?.()).find(Boolean) || null,
  };
}

module.exports = { createTriggers, FILES };
