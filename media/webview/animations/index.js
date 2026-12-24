// The registry: everything outside animations/ imports from this file only.

import CALM from './calm.js';
import moves from './special/moves.js';
import daily from './special/daily.js';
import rust from './special/rust.js';
import fun from './special/fun.js';
import outdoors from './special/outdoors.js';
import sky from './special/sky.js';
import sport from './special/sport.js';
import music from './special/music.js';
import problemsEvents from './events/problems.js';
import gitEvents from './events/git.js';
import debugEvents from './events/debug.js';
import sessionEvents from './events/session.js';
import editingEvents from './events/editing.js';
import filesEvents from './events/files.js';
import themeEvents from './events/theme.js';
import buildsEvents from './events/builds.js';

export { CALM };
export { REACTIONS, DIZZY, DRAGGED, LANDING, WALK } from './interaction.js';
export { VERBS, WORK, RESULTS, working, result, kindOf, jobLabel } from './jobs/index.js';

/** Shown every few minutes, out of the blue. */
export const SPECIALS = [...moves, ...daily, ...rust, ...fun, ...outdoors, ...sky, ...sport, ...music];

/** Reactions to what you do in VS Code, by id. */
export const EVENTS = Object.fromEntries([...problemsEvents, ...gitEvents, ...debugEvents, ...sessionEvents, ...editingEvents, ...filesEvents, ...themeEvents, ...buildsEvents].map((a) => [a.id, a]));
