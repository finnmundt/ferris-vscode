// What Ferris does next: idling, reactions to VS Code, commands, clicks. No browser in here, and no
// clock of its own either: whoever calls says what time it is.

import { W, H, GROUND, compose, defaultPose } from './sprite.js';
import { HALF, TALL } from './body.js';
import { squash } from './animations/kit.js';
import { ShakeMeter } from './shake.js';
import {
  CALM, STILL, SPECIALS, EVENTS, REACTIONS, WALK, DRAGGED, SHAKEN, FLYING, LANDING, HARD_LANDING, DIZZY,
  WORK, working, result,
} from './animations/index.js';

const MINUTE = 60000;
const SPECIAL_EVERY = [MINUTE, 5 * MINUTE];
const STROLL_EVERY = [20000, 60000];
const MIN_SCENE = 4000; // even an instant command gets long enough to watch the scene
const BRIEF = new Set(['git', 'npm', 'task']); // everyday commands get a shorter scene and verdict
const MIN_BRIEF = 1500;
const BRIEF_VERDICT = 2000;
// A command he has heard nothing new of for this long is left alone until it gets further or ends:
const SETTLE = 12000; // a server, or a program started by cargo ...
const SETTLE_CARGO = 60000; // ... and cargo itself, which may be busy with one big crate
const STALE = 20000; // a reaction that had to wait longer than this is dropped
const LEAVING = 700;
const SPEAKING = 2600;
const HARD = 520; // px per second at which hitting something hurts ...
const DAZING = 860; // ... and at which it leaves him dizzy
const SQUASHED = 150; // ms after hitting something
const RECOVERY = 1500; // ms after a shaking during which he lands dizzy

const ENTRANCE = { ...LANDING, say: 'Ferris here!' };

const between = ([a, b]) => a + Math.random() * (b - a);
const reaction = (id) => REACTIONS.find((r) => r.id === id);

/** Draws from a list in random order; nothing comes twice before everything came once. */
function bag(list) {
  let left = [];
  let last;
  return () => {
    if (!left.length) {
      left = [...list];
      for (let i = left.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [left[i], left[j]] = [left[j], left[i]];
      }
      if (left.at(-1) === last) left.unshift(left.pop());
    }
    last = left.pop();
    return last;
  };
}

/** How far an animation draws to the left and right of his middle and above his feet, in picture pixels, and how high its path goes, 0..1. */
const reaches = new WeakMap();
function reach(anim) {
  if (!reaches.has(anim)) {
    let left = 0;
    let right = 0;
    let up = 0;
    let rise = 0;
    for (let t = 0; t < Math.min(anim.ms, 8000); t += 50) {
      const pose = defaultPose();
      anim.run(pose, t);
      const picture = compose(pose);
      rise = Math.max(rise, anim.path?.(t / anim.ms).y ?? 0);
      for (let i = 0; i < W * H; i++) {
        if (!picture[i]) continue;
        left = Math.max(left, W / 2 - (i % W));
        right = Math.max(right, (i % W) + 1 - W / 2);
        up = Math.max(up, GROUND - Math.floor(i / W));
      }
    }
    reaches.set(anim, [left, right, up, rise]);
  }
  return reaches.get(anim);
}

/** Pressed against what he hit, the harder the flatter. */
function crash(pose, { side, speed }) {
  const by = Math.min(0.5, speed / 1800);
  if (by < 0.1) return;
  pose.turn = 0;
  pose.eyes = 'closed';
  if (side === 'floor') squash(pose, by);
  else if (side === 'ceiling') pose.squash = { wide: 1 + by * 0.7, tall: 1 - by, py: GROUND - TALL };
  else pose.squash = { wide: 1 - by, tall: 1 + by * 0.5, px: W / 2 + (side === 'left' ? -HALF : HALF) };
}

export class Brain {
  mode = 'gone'; // gone | anim | walk | drag | fly | leave
  anim = null;
  since = 0; // when the current animation or mode began
  roam = true;
  focused = true; // is anyone working in this window?
  gentle = false; // reduced motion: he stays where he is and shows a picture now and then
  speech = null; // { text, from, to }
  pointer = null; // its x, or null if it is not in the box
  hovered = false;
  moving = false; // is he on his way through the box? Being carried does not count, the mouse does that

  #body;
  #save;
  #from = 0; // where he stood when the animation began
  #shake = null; // measures the pointer while it holds him
  #shakenAt = -Infinity; // when he was last
  #hit = null; // what he bumped into last: { side, speed, at }
  #dizzy = false; // from being shaken
  #impact = 0; // the hardest bump of this flight
  #afterwards = null; // what he does once he has landed
  #leaving = false; // he goes as soon as he has landed
  #jobs = new Map(); // commands by id, until their verdict was shown
  #acted = null; // the command he is acting out
  #verdict = null; // the animation showing how a command went
  #waiting = []; // reactions waiting for him to be free
  #resting = null; // replaces idling while set, e.g. dozing while you are away
  #clicks = [];
  #strollAt;

  #nextCalm = bag(CALM);
  #nextSpecial = bag(SPECIALS);
  #nextReaction = bag(REACTIONS.filter((r) => r.id !== 'spin'));
  // one bag of scenes per command, so all five come up before one repeats
  #nextScene = Object.fromEntries(Object.entries(WORK).map(([kind, list]) => [kind, bag(list.map((_, i) => i))]));

  /** `save` is called whenever `specialAt` or his place may have changed. */
  constructor(body, now, specialAt, save) {
    this.#body = body;
    this.#save = save;
    // a time from before the view was rebuilt still counts, so switching views does not restart the wait
    const valid = specialAt > now && specialAt < now + SPECIAL_EVERY[1];
    this.specialAt = valid ? specialAt : now + between(SPECIAL_EVERY);
    this.#strollAt = now + between(STROLL_EVERY);
  }

  /** On his way down into the box, so his place in it is not saved yet. */
  get arriving() {
    return this.mode === 'fly' && this.#afterwards === ENTRANCE;
  }

  /** Which side of him the pointer is on: -1, 0, 1, or null if it is elsewhere. */
  get look() {
    if (this.pointer === null) return null;
    const dx = this.pointer - this.#body.x;
    return Math.abs(dx) < 8 * this.#body.scale ? 0 : Math.sign(dx);
  }

  get present() {
    return this.mode !== 'gone' && this.mode !== 'leave' && !this.#leaving;
  }

  // ---------- coming and going ----------

  arrive(now) {
    this.#leaving = false;
    this.#fly(now, 0, 0, ENTRANCE);
    this.#body.enter();
  }

  leave(now) {
    if (this.#body.still) this.#start('leave', null, now);
    else {
      this.#leaving = true;
      this.#fly(now);
    }
    this.#jobs.clear();
    this.#acted = null;
    this.#waiting = [];
    this.#resting = null;
  }

  // ---------- what happens in VS Code ----------

  react(id, now) {
    if (!Object.hasOwn(EVENTS, id) || !this.present) return;
    const event = EVENTS[id];
    if (event.stay) this.#resting = event;
    if (event.ends) {
      this.#resting = null;
      this.#waiting = [];
      if (now >= this.specialAt) this.specialAt = now + between(SPECIAL_EVERY);
    }
    const standing = this.mode === 'anim';
    const calm = this.mode === 'walk' || (standing && this.#idling);
    const free = calm || (standing && (SPECIALS.includes(this.anim) || this.anim.stay || this.anim.id === 'sleep'));
    // polite reactions only ever interrupt calm moments, and are skipped otherwise
    if (event.polite ? calm : free && this.#body.lift === 0) this.play(event, now);
    else if (!event.polite && !event.stay) {
      this.#waiting = [...this.#waiting.filter((w) => w.event !== event), { event, at: now }].slice(-3);
    }
  }

  /** The view was rebuilt while he was resting. */
  keepResting(id) {
    this.#resting = EVENTS[id] || null;
  }

  /** News about a command: it began, got further, ended, or is 'gone' with its terminal. False if nothing shows of it. */
  command(update, now) {
    if (!this.present || !Object.hasOwn(WORK, update.kind)) return false;
    const job = this.#jobs.get(update.id);
    if (update.state === 'gone') {
      this.#jobs.delete(update.id);
      if (job && job === this.#acted) {
        this.#acted = null;
        this.#afterwards = null;
        if (this.anim === job.shown) this.#next(now);
      }
    } else if (!job) {
      const fresh = { ...update, newsAt: now };
      this.#jobs.set(update.id, fresh);
      if (fresh.state === 'running' && (this.mode === 'anim' || this.mode === 'walk')) this.#act(fresh, now);
    } else {
      job.newsAt = now;
      if (update.phase !== 'running') job.settled = false;
      Object.assign(job, update); // the scene reads its progress from here
      return job.state !== 'running' || this.anim === job.shown;
    }
    return true;
  }

  #act(job, now) {
    job.variant ??= this.#nextScene[job.kind]();
    job.shown = working(job, job.variant);
    job.startedAt ??= now;
    this.#acted = job;
    this.play(job.shown, now);
  }

  /** A command that is over and whose verdict can be shown now. */
  #finished(now) {
    for (const job of this.#jobs.values()) {
      if (job.state !== 'running' && now >= this.#verdictAt(job)) return job;
    }
  }

  /** From when on its verdict may be shown: he acts a command out for a moment, even if it is over at once. */
  #verdictAt(job) {
    if (job !== this.#acted || job.settled) return -Infinity;
    return job.startedAt + (BRIEF.has(job.kind) ? MIN_BRIEF : MIN_SCENE);
  }

  #judge(job, now) {
    this.#jobs.delete(job.id);
    if (job === this.#acted) this.#acted = null;
    this.#verdict = BRIEF.has(job.kind) ? { ...result(job), ms: BRIEF_VERDICT } : result(job);
    this.play(this.#verdict, now);
  }

  // ---------- what you do with him ----------

  trick(now) {
    this.#ask(this.#nextSpecial, now);
  }

  greet(now) {
    this.#ask(() => reaction('greet'), now);
  }

  nap(now) {
    this.#ask(() => ({ ...SPECIALS.find((a) => a.id === 'sleep'), ms: MINUTE }), now);
  }

  #ask(choose, now) {
    if (this.mode === 'anim' || this.mode === 'walk') this.play(choose(), now);
  }

  poke(now) {
    if (!this.present || this.mode === 'fly') return;
    this.#clicks = [...this.#clicks.filter((c) => now - c < 2500), now];
    const previous = this.#clicks.at(-2);
    if (this.#clicks.length >= 5) {
      this.#clicks = [];
      this.play(DIZZY, now);
    } else if (now - previous < 350) this.play(reaction('spin'), now);
    else if (this.anim?.id === 'sleep' || this.anim?.asleep) this.play(reaction('startle'), now);
    else this.play(this.#nextReaction(), now);
  }

  grab(now) {
    this.#start('drag', DRAGGED, now);
    this.#shake = new ShakeMeter();
  }

  /** The pointer moved while holding him. */
  carry(x, y, now) {
    this.#shake.add(x, y, now);
  }

  letGo(now, vx, vy) {
    this.#fly(now, vx, vy);
    this.#dizzy = now - this.#shakenAt < RECOVERY;
  }

  // ---------- one thing after the other ----------

  play(anim, now) {
    if (this.#body.lift > 0) return this.#fly(now, 0, 0, anim);
    this.#start('anim', anim, now);
    this.#from = this.#body.x;
  }

  #start(mode, anim, now) {
    this.mode = mode;
    this.anim = anim;
    this.since = now;
    this.speech = null;
    if (anim?.say) this.#say(anim.say, now + (anim.sayAt || 0));
  }

  #say(text, from) {
    this.speech = { text, from, to: from + SPEAKING };
  }

  #fly(now, vx = 0, vy = 0, afterwards = null) {
    this.#start('fly', FLYING, now);
    this.#body.throw(vx, vy);
    this.#afterwards = afterwards;
    this.#impact = 0;
    this.#hit = null;
    this.#dizzy = false;
  }

  #flown(now, dt) {
    const body = this.#body;
    if (this.gentle) body.land();
    for (const hit of body.fly(dt)) {
      this.#hit = { ...hit, at: now };
      this.#impact = Math.max(this.#impact, hit.speed);
      // with something to do he does not bounce around first
      if (this.#afterwards && hit.side === 'floor') body.land();
    }
    if (body.still) this.#land(now);
  }

  #land(now) {
    this.#save();
    if (this.#leaving) {
      this.#leaving = false;
      return this.#start('leave', null, now);
    }
    const landing = this.#dizzy || this.#impact > DAZING ? DIZZY : this.#impact > HARD ? HARD_LANDING : LANDING;
    this.play(this.#afterwards || landing, now);
  }

  /** Decides what comes next, once an animation or a walk is over. */
  #next(now) {
    this.#body.land();
    this.#save();
    const over = this.#finished(now);
    if (over) return this.#judge(over, now);
    const job = [...this.#jobs.values()].findLast((j) => j.state === 'running' ? !j.settled : j === this.#acted);
    if (job) return this.#act(job, now);
    this.#waiting = this.#waiting.filter((w) => now - w.at < STALE);
    if (this.#waiting.length) return this.play(this.#waiting.shift().event, now);
    if (this.#resting) return this.play(this.#resting, now);
    // nobody is looking, or nobody wants to see him move
    if (!this.focused || this.gentle) return this.play(STILL, now);
    if (now >= this.specialAt) {
      this.specialAt = now + between(SPECIAL_EVERY);
      this.#save();
      return this.play(this.#nextSpecial(), now);
    }
    if (this.roam && now >= this.#strollAt) {
      this.#strollAt = now + between(STROLL_EVERY);
      if (this.#body.pickTarget()) return this.#start('walk', WALK, now);
    }
    this.play(this.#nextCalm(), now);
  }

  /** The window got or lost the focus. */
  attend(focused, now) {
    if (focused === this.focused) return;
    this.focused = focused;
    // no special the moment you get back to work
    if (now >= this.specialAt) this.specialAt = now + between(SPECIAL_EVERY);
    if (this.mode === 'walk' || (this.mode === 'anim' && this.#idling)) this.#next(now);
  }

  /** Nothing going on that an interruption would spoil. */
  get #idling() {
    return this.anim === STILL || CALM.includes(this.anim);
  }

  /** Lets time pass: `dt` seconds of movement, and whatever decision is due. */
  step(now, dt) {
    if (this.mode === 'walk') {
      if (this.#body.walk(dt) || !this.roam || this.gentle || this.#finished(now)) this.#next(now);
    } else if (this.mode === 'fly') this.#flown(now, dt);
    else if (this.mode === 'drag') this.#held(now);
    else if (now >= this.due()) this.#decide(now);
    const zooming = !this.#body.zoom(this.#zoom, this.gentle ? Infinity : dt);
    this.moving = (this.mode === 'anim' ? this.#travel(now, dt) : this.mode === 'walk' || this.mode === 'fly') || zooming;
  }

  /** The scale he should have now: specials that are too big for the box are shown smaller instead of cut off. */
  get #zoom() {
    if (this.mode !== 'anim' || !SPECIALS.includes(this.anim)) return this.#body.size;
    const [left, right, up, rise] = reach(this.anim);
    return this.#body.fit(left, right, up, this.gentle ? 0 : rise);
  }

  /** When the next decision has to be made, if nothing happens before. */
  due() {
    if (this.mode === 'leave') return this.since + LEAVING;
    if (this.mode !== 'anim') return Infinity;
    return Math.min(this.since + this.anim.ms, this.#settleDue(), this.#verdictDue());
  }

  /** When he has seen enough of a command without news: it may run for hours. */
  #settleDue() {
    const job = this.#acted;
    if (job?.state !== 'running' || this.anim !== job.shown) return Infinity;
    const patience = BRIEF.has(job.kind) || job.phase === 'running' ? SETTLE : SETTLE_CARGO;
    return Math.max(this.since, job.newsAt) + patience;
  }

  /** When the first verdict is due. */
  #verdictDue() {
    if ([this.#verdict, LANDING, HARD_LANDING, DIZZY].includes(this.anim)) return Infinity; // it waits for these to end
    const over = [...this.#jobs.values()].filter((job) => job.state !== 'running');
    return Math.min(...over.map((job) => this.#verdictAt(job)));
  }

  #decide(now) {
    if (this.mode === 'leave') {
      this.mode = 'gone';
      return;
    }
    const over = this.#finished(now);
    if (over && this.anim !== this.#verdict) return this.#judge(over, now);
    if (this.#acted && this.anim === this.#acted.shown) this.#acted.settled = true;
    this.#next(now);
  }

  /** He is shaken as long as the pointer jerks him about; it shows for a while afterwards. */
  #held(now) {
    const since = this.#shake.since(now);
    if (since !== null && this.anim !== SHAKEN) this.#start('drag', SHAKEN, since);
    else if (since === null && this.anim === SHAKEN) this.#start('drag', DRAGGED, now);
    if (since !== null) this.#shakenAt = now;
  }

  /** Follows the animation's path, or steps away from the wall if its props need the space. True on the way. */
  #travel(now, dt) {
    const body = this.#body;
    const [left, right, up] = reach(this.anim);
    if (this.gentle || !this.anim.path) return !body.makeRoom(left, right, this.gentle ? Infinity : dt);
    const t = now - this.since;
    const at = this.anim.path(Math.min(1, t / this.anim.ms));
    const blend = Math.min(1, t / 700);
    const [lo, hi] = body.range(left, right);
    const from = body.clamp(this.#from);
    body.x = from + (lo + at.x * (hi - lo) - from) * blend;
    body.lift = at.y * body.flyRoom(up) * blend;
    return true;
  }

  /** What he looks like right now. */
  pose(now) {
    const pose = this.#posture(now);
    const { squash: flat } = pose;
    if (flat?.wide > 1) {
      // squashed he is wider than usual: next to a wall he spreads the other way
      const { x, width, scale } = this.#body;
      const lacking = (room) => Math.max(0, HALF * flat.wide - room / scale) / (flat.wide - 1);
      flat.px = (W - 1) / 2 + lacking(width - x) - lacking(x);
    }
    return pose;
  }

  #posture(now) {
    const pose = defaultPose();
    const t = now - this.since;
    if (this.mode === 'leave') {
      // wave, then slip down out of sight
      pose.clip = true;
      pose.eyes = 'happy';
      pose.clawR.y = -8;
      pose.dy = Math.round(Math.max(0, t - 250) / 22);
      return pose;
    }
    const body = this.#body;
    pose.seen = {
      left: Math.max(0, Math.ceil(W / 2 - body.x / body.scale)),
      right: Math.min(W, Math.floor(W / 2 + (body.width - body.x) / body.scale)),
      top: Math.max(0, Math.ceil(GROUND + (body.lift - body.floor) / body.scale)),
    };
    if (this.mode === 'fly') {
      const room = Math.min(body.lift, body.ceiling - body.lift) > 12 * body.scale;
      this.anim.run(pose, t, { vx: body.vx, vy: body.vy, room, sliding: body.lift === 0 && body.vy === 0 });
      if (this.#hit && now - this.#hit.at < SQUASHED) crash(pose, this.#hit);
      return pose;
    }
    this.anim.run(pose, t);
    if (this.mode === 'walk') pose.lookX = body.heading;
    if (this.mode === 'anim' && this.#idling) {
      pose.lookX = this.look ?? pose.lookX;
      if (this.hovered) pose.eyes = 'happy';
    }
    return pose;
  }
}
