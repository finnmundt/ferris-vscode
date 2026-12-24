// What Ferris does next: idling, reactions to VS Code, commands, clicks. No browser in here, and no
// clock of its own either: whoever calls says what time it is.

import { W, H, compose, defaultPose } from './sprite.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, DIZZY, DRAGGED, LANDING, WALK, WORK, working, result } from './animations/index.js';

const MINUTE = 60000;
const SPECIAL_EVERY = [MINUTE, 5 * MINUTE];
const STROLL_EVERY = [20000, 60000];
const MIN_SCENE = 4000; // even an instant command gets long enough to watch the scene
const BRIEF = new Set(['git', 'npm', 'task']); // everyday commands get a shorter scene and verdict
const MIN_BRIEF = 1500;
const BRIEF_VERDICT = 2000;
const SETTLE = 12000; // a server or a program that runs longer than this is left alone until it ends
const STALE = 20000; // a reaction that had to wait longer than this is dropped
const LEAVING = 700;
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

/** How far an animation draws to the left and right of his middle, in picture pixels, from samples. */
const reaches = new WeakMap();
function reach(anim) {
  if (!reaches.has(anim)) {
    let left = 0;
    let right = 0;
    for (let t = 0; t < Math.min(anim.ms, 8000); t += 120) {
      const pose = defaultPose();
      anim.run(pose, t);
      const picture = compose(pose);
      for (let i = 0; i < W * H; i++) {
        if (!picture[i]) continue;
        left = Math.max(left, W / 2 - (i % W));
        right = Math.max(right, (i % W) + 1 - W / 2);
      }
    }
    reaches.set(anim, [left, right]);
  }
  return reaches.get(anim);
}

export class Brain {
  mode = 'gone'; // gone | anim | walk | drag | fall | leave
  anim = null;
  since = 0; // when the current animation or mode began
  roam = true;
  speech = null; // { text, from, to }
  pointer = null; // its x, or null if it is not in the box
  hovered = false;
  moving = false; // is he on his way through the box?

  #body;
  #save;
  #from = 0; // where he stood when the animation began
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
    return this.mode === 'fall' && this.#afterwards === ENTRANCE;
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
    const body = this.#body;
    this.#leaving = false;
    body.lift = Math.min(body.floor + 20 * body.scale, 180); // from above the box
    this.#fall(now, 0, 0, ENTRANCE);
  }

  leave(now) {
    if (this.#body.lift > 0) {
      this.#leaving = true;
      this.#fall(now);
    } else this.#start('leave', null, now);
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
    const calm = this.mode === 'walk' || (this.mode === 'anim' && CALM.includes(this.anim));
    const free = calm || (this.mode === 'anim' && (SPECIALS.includes(this.anim) || this.anim.stay || this.anim.id === 'sleep'));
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

  /** News about a command: it began, got further, ended, or is 'gone' with its terminal. */
  command(update, now) {
    if (!this.present || !Object.hasOwn(WORK, update.kind)) return;
    const job = this.#jobs.get(update.id);
    if (update.state === 'gone') {
      this.#jobs.delete(update.id);
      if (job && job === this.#acted) {
        this.#acted = null;
        this.#afterwards = null;
        if (this.anim === job.shown) this.#next(now);
      }
    } else if (!job) {
      const fresh = { ...update };
      this.#jobs.set(update.id, fresh);
      if (fresh.state === 'running' && (this.mode === 'anim' || this.mode === 'walk')) this.#act(fresh, now);
    } else {
      if (update.phase === 'running' && job.phase !== 'running') job.runsSince = now;
      Object.assign(job, update); // the scene reads its progress from here
    }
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
      if (job.state !== 'running' && (job !== this.#acted || now >= this.#verdictAt(job))) return job;
    }
  }

  #verdictAt(job) {
    return job.startedAt + (job.settled ? 0 : BRIEF.has(job.kind) ? MIN_BRIEF : MIN_SCENE);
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
    if (!this.present || this.mode === 'fall') return;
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
    this.#say('put me down!', now + 300, 1400);
  }

  letGo(now, vx, vy) {
    this.#fall(now, vx, vy);
  }

  // ---------- one thing after the other ----------

  play(anim, now) {
    if (this.#body.lift > 0) return this.#fall(now, 0, 0, anim);
    this.#start('anim', anim, now);
    this.#from = this.#body.x;
    if (anim.say) this.#say(anim.say, now + (anim.sayAt || 0));
  }

  #start(mode, anim, now) {
    this.mode = mode;
    this.anim = anim;
    this.since = now;
    this.speech = null;
  }

  #say(text, from, ms = 2600) {
    this.speech = { text, from, to: from + ms };
  }

  #fall(now, vx = 0, vy = 0, afterwards = null) {
    this.#start('fall', DRAGGED, now);
    this.#body.drop(vx, vy);
    this.#afterwards = afterwards;
  }

  #land(now) {
    const body = this.#body;
    const hard = body.peak > Math.max(220, 90 * body.scale) && Math.abs(body.vy) > 520;
    body.lift = 0;
    this.#save();
    if (this.#leaving) {
      this.#leaving = false;
      this.#start('leave', null, now);
    } else this.play(this.#afterwards || (hard ? DIZZY : LANDING), now);
  }

  /** Decides what comes next, once an animation or a walk is over. */
  #next(now) {
    this.#body.lift = 0;
    this.#save();
    const over = this.#finished(now);
    if (over) return this.#judge(over, now);
    const job = [...this.#jobs.values()].findLast((j) => j.state === 'running' ? !j.settled : j === this.#acted);
    if (job) return this.#act(job, now);
    this.#waiting = this.#waiting.filter((w) => now - w.at < STALE);
    if (this.#waiting.length) return this.play(this.#waiting.shift().event, now);
    if (this.#resting) return this.play(this.#resting, now);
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

  /** Lets time pass: `dt` seconds of movement, and whatever decision is due. */
  step(now, dt) {
    if (this.mode === 'walk') {
      if (this.#body.walk(dt) || !this.roam || this.#finished(now)) this.#next(now);
    } else if (this.mode === 'fall') {
      if (this.#body.fall(dt)) this.#land(now);
    } else if (this.mode === 'leave') {
      if (now - this.since > LEAVING) this.mode = 'gone';
    } else if (this.mode === 'anim') {
      const over = this.anim !== this.#verdict && this.#finished(now);
      if (over) this.#judge(over, now);
      else if (now >= this.since + this.anim.ms) this.#next(now);
      else if (this.#canSettle(now)) {
        this.#acted.settled = true;
        this.#next(now);
      }
    }
    this.moving = this.mode === 'anim' ? this.#travel(now, dt) : ['walk', 'fall', 'drag'].includes(this.mode);
  }

  #canSettle(now) {
    const job = this.#acted;
    if (job?.state !== 'running' || this.anim !== job.shown) return false;
    return now >= Math.max(this.since, BRIEF.has(job.kind) ? 0 : job.runsSince ?? Infinity) + SETTLE;
  }

  /** Follows the animation's path, or steps away from the wall if its props need the space. True on the way. */
  #travel(now, dt) {
    const body = this.#body;
    const [left, right] = reach(this.anim);
    if (!this.anim.path) return !body.makeRoom(left, right, dt);
    const t = now - this.since;
    const at = this.anim.path(Math.min(1, t / this.anim.ms));
    const blend = Math.min(1, t / 700);
    const [lo, hi] = body.range(left, right);
    body.x = this.#from + (lo + at.x * (hi - lo) - this.#from) * blend;
    body.lift = at.y * body.flyRoom * blend;
    return true;
  }

  /** What he looks like right now. */
  pose(now) {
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
    // at large sizes the top of the picture is outside the box: keep the progress bar inside
    pose.hudY = Math.max(0, Math.ceil((48 * body.scale + body.lift - body.floor) / body.scale));
    this.anim.run(pose, t);
    if (this.mode === 'walk') pose.lookX = body.heading;
    if (this.mode === 'anim' && CALM.includes(this.anim)) {
      pose.lookX = this.look ?? pose.lookX;
      if (this.hovered) pose.eyes = 'happy';
    }
    return pose;
  }
}
