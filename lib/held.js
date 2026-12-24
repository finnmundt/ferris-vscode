// Reactions that happen while his view is hidden (Source Control or Run and Debug open, say) are kept
// for a little while and played when you come back. No VS Code in here.
const KEEP_FOR = 2 * 60000;
const KEEP = 3;
/** Small gestures that mean nothing later on: the `polite` ones in webview/animations/events. */
const FLEETING = new Set(['breakpointSet', 'takeBreak', 'nod', 'multicursor', 'openManifest', 'openReadme', 'secrets']);

function createHeld(now = Date.now) {
  let held = [];
  return {
    add(message) {
      if (FLEETING.has(message.id)) return;
      held = [...held.filter((h) => h.message.id !== message.id), { message, at: now() }].slice(-KEEP);
    },
    /** The messages still worth delivering; the box is empty afterwards. */
    take() {
      const fresh = held.filter((h) => now() - h.at < KEEP_FOR).map((h) => h.message);
      held = [];
      return fresh;
    },
  };
}

module.exports = { createHeld, FLEETING };
