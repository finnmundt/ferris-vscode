// How long each special animation takes. They come around less often than they could, so when one
// does, it is worth watching: most run about twice their basic length, each in the way that suits it.

import { SPECIAL } from './animations.js';
import { ADVENTURES } from './adventures.js';

/** More rounds of something that repeats anyway. */
const more = (k) => ({ type: 'more', k });
/** The whole story, taken more slowly. */
const slow = (k) => ({ type: 'slow', k });
/** Linger in the middle: play from..to (ms) `times` times before moving on. */
const linger = (from, to, times) => ({ type: 'linger', from, to, times });

// Not listed on purpose: backflip, yawn and sneeze are quick by nature.
export const PACE = {
  wave: more(1.5), snap: more(1.8), cheer: more(1.7), dance: more(2.4), hop: more(2), sleep: more(2.6),
  coffee: more(2.1), typing: more(2.3), book: more(2.5), juggle: more(2.2), bubbles: more(2), peek: linger(1700, 2900, 3),
  love: more(1.8), headphones: more(2.5), weights: more(2), fishing: linger(0, 4200, 2), inspect: more(2),
  compile: slow(1.7), party: more(2.2), shades: linger(1500, 3000, 3), umbrella: more(2.3), butterfly: more(1.8),
  balloon: slow(1.8), wizard: linger(2000, 4200, 2), gear: more(1.7), duck: linger(0, 4000, 2), hardhat: more(1.9),
  unsafe: more(1.6), pushups: more(2.2), skate: more(2), scuttle: slow(1.8), crown: more(2), magic: linger(2000, 3000, 4),
  selfie: linger(0, 2200, 2), rave: more(2),
  jetpack: slow(1.6), parachute: slow(1.7), trampoline: slow(1.3), fireworks: more(2.2), paperplane: slow(1.5),
  kite: more(2.1), surf: more(2), cartwheel: slow(1.3), soccer: slow(1.4), basketball: linger(0, 2600, 2),
  snail: slow(2.2), babycrab: slow(1.7), ufo: slow(1.6), snorkel: more(1.9), snow: linger(4200, 7500, 2),
  garden: linger(5000, 7500, 3), paint: slow(1.8), campfire: slow(1.8), telescope: linger(3000, 5000, 3),
  drums: more(2), guitar: more(2.4), levitate: slow(2), pizza: slow(2), icecream: more(2.1), phone: more(1.9),
  magnet: linger(2600, 6000, 2), treasure: slow(1.5), mail: linger(2600, 6000, 2), sweep: more(2), jumprope: more(2.2),
  yoyo: linger(0, 2800, 2), boxing: more(2), hourglass: more(2),
};

export function pace(anim) {
  const how = PACE[anim.id];
  if (!how) return anim;
  if (how.type === 'more') return { ...anim, ms: Math.round(anim.ms * how.k) };
  if (how.type === 'slow') {
    return { ...anim, ms: Math.round(anim.ms * how.k), sayAt: (anim.sayAt || 0) * how.k, run: (p, t) => anim.run(p, t / how.k) };
  }
  const { from, to, times } = how;
  const span = to - from;
  const extra = span * (times - 1);
  const story = (t) => (t < to ? t : t < to + extra ? from + ((t - from) % span) : t - extra);
  return {
    ...anim,
    ms: anim.ms + extra,
    sayAt: anim.sayAt > to ? anim.sayAt + extra : anim.sayAt,
    run: (p, t) => anim.run(p, story(t)),
  };
}

export const SPECIALS = [...SPECIAL, ...ADVENTURES].map(pace);
