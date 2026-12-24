// The registry: everything outside animations/ imports from this file only.

import CALM, { STILL } from './calm.js';
import REACTIONS from './clicks.js';
import moves from './special/moves.js';
import daily from './special/daily.js';
import rust from './special/rust.js';
import fun from './special/fun.js';
import outdoors from './special/outdoors.js';
import sky from './special/sky.js';
import sport from './special/sport.js';
import music from './special/music.js';
import horror from './special/horror.js';
import scifi from './special/scifi.js';
import fantasy from './special/fantasy.js';
import adventure from './special/adventure.js';
import heroes from './special/heroes.js';
import thriller from './special/thriller.js';
import cinema from './special/cinema.js';
import games from './special/games.js';
import mascots from './special/mascots.js';
import code from './special/code.js';
import museum from './special/museum.js';
import show from './special/show.js';
import problems from './events/problems.js';
import git from './events/git.js';
import debug from './events/debug.js';
import session from './events/session.js';
import editing from './events/editing.js';
import files from './events/files.js';
import theme from './events/theme.js';
import builds from './events/builds.js';
import extensions from './events/extensions.js';

export { CALM, STILL, REACTIONS };
export { WALK, DRAGGED, SHAKEN, FLYING, LANDING, HARD_LANDING, DIZZY } from './moves.js';
export { WORK, RESULTS, working, result } from './jobs/index.js';

/** Shown every few minutes, out of the blue. */
export const SPECIALS = [...moves, ...daily, ...rust, ...fun, ...outdoors, ...sky, ...sport, ...music, ...horror, ...scifi, ...fantasy, ...adventure, ...heroes, ...thriller, ...cinema, ...games, ...mascots, ...code, ...museum, ...show];

/** Reactions to what you do in VS Code, by id. */
export const EVENTS = Object.fromEntries(
  [...problems, ...git, ...debug, ...session, ...editing, ...files, ...theme, ...builds, ...extensions].map((a) => [a.id, a]),
);
