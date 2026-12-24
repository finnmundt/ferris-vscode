// What Ferris notices in VS Code. Each file here pairs with webview/animations/events/<same name>.js
// and calls `emit(id, cooldownSeconds)` with an animation id from that file.
const GROUPS = {
  problems: require('./problems.js'),
  git: require('./git.js'),
  debug: require('./debug.js'),
  session: require('./session.js'),
  editing: require('./editing.js'),
  files: require('./files.js'),
  theme: require('./theme.js'),
  builds: require('./builds.js'),
  extensions: require('./extensions.js'),
};

/** `tools` is { vscode, context, jobs, post }. */
function createTriggers(tools) {
  const last = new Map();
  const emit = (id, cooldown = 0) => {
    const now = Date.now();
    if (now - (last.get(id) ?? -Infinity) < cooldown * 1000) return;
    last.set(id, now);
    tools.post({ type: 'event', id });
  };
  const all = Object.values(GROUPS).map((group) => group({ ...tools, emit }));
  return {
    disposables: all.flatMap((t) => t.disposables),
    /** The animation that should replace idling right now, if any. */
    resting: () => all.map((t) => t.resting?.()).find(Boolean) || null,
  };
}

module.exports = { createTriggers, GROUPS };
