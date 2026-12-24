// Every animation with its category, for the tests, the renderer and the overview in docs/.
import { readdirSync } from 'node:fs';
import {
  CALM, STILL, SPECIALS, EVENTS, REACTIONS, WALK, DRAGGED, SHAKEN, FLYING, LANDING, HARD_LANDING, DIZZY, WORK, working, result,
} from '../webview/animations/index.js';

export const TOOLS = ['git', 'npm', 'task']; // one scene each; every other kind of command is Rust's and has five
export const job = (kind, more) => ({ id: 1, kind, state: 'running', phase: '', done: 12, total: 40, passed: 0, failed: 0, ...more });

const of = (category, list) => list.map((anim) => ({ category, id: anim.id, anim }));
const scenes = (kinds) => kinds.flatMap((kind) => WORK[kind].map((scene, i) => working(job(kind), i)));

export const CATALOG = [
  ...of('idle', CALM),
  ...of('special', SPECIALS),
  ...of('click', REACTIONS),
  ...of('move', [WALK, STILL, DRAGGED, SHAKEN, FLYING, LANDING, HARD_LANDING, DIZZY]),
  ...of('rust', scenes(Object.keys(WORK).filter((kind) => !TOOLS.includes(kind)))),
  ...of('tool', scenes(TOOLS)),
  ...of('result', ['ok', 'fail', 'stopped'].map((state) => result(job('build', { state })))),
  ...of('event', Object.values(EVENTS)),
];

/** How long to look at an animation that has no end of its own. */
export const length = (anim) => (Number.isFinite(anim.ms) ? anim.ms : 6000);

const root = new URL('../webview/animations/', import.meta.url);
/** All files with animations, relative to webview/animations/. */
export const FILES = readdirSync(root, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.js') && !/index|kit|props|crew|scenery|hud/.test(f)).sort();
