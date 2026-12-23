// What Ferris does while a cargo (or rustc / rustup) command runs, and how he takes the result.

import { art, rect, set, line, text, textWidth, GROUND, W } from './sprite.js';

const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;
const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);
const front = (p, paint) => p.front.push(paint);
const happy = (p) => { p.eyes = 'happy'; p.mouth = 'grin'; };

const GEAR = ['..N.N..', '.NNNNN.', 'NNDDDNN', '.ND.DN.', 'NNDDDNN', '.NNNNN.', '..N.N..'];
const CRATE = ['CCCCCCCC', 'CTCCCCTC', 'CCTCCTCC', 'CCCTTCCC', 'CCTCCTCC', 'CCCCCCCC'];
const FLASK = ['.WWW.', '..W..', '..W..', '.WGW.', 'WGGGW', 'WWWWW'];
const BOARD = ['..NNN..', 'CWWWWWC', 'CWNNWWC', 'CWWWWWC', 'CWNNNWC', 'CWWWWWC', 'CCCCCCC'];
const GLASS = ['.NNN.', 'NBBWN', 'NBBBN', 'NBBBN', '.NNN.', '....C', '.....C'];
const SPECS = ['DDDDD..DDDDD', 'D...DDDD...D', 'D...D..D...D', 'DDDDD..DDDDD'];
const BOOK = ['CCCCCCCCCCCC', 'CWWWWCCWWWWC', 'CWNNWCCWNNWC', 'CWWWWCCWWWWC', 'CCCCCCCCCCCC'];
const ROCKET = ['...R...', '..WWW..', '..WBW..', '..WWW..', '..WWW..', '.RWWWR.', 'RR.W.RR'];
const WATCH = ['..NN..', '.NWWN.', 'NWKWWN', 'NWKKWN', '.NWWN.', '..NN..'];
const WRENCH = ['NN.NN', 'NNNNN', '.NNN.', '..N..', '..N..', '..N..', '.NNN.'];
const ANVIL = ['NNNNNNNNN.', '.NNNNNNN..', '...DDD....', '...DDD....', '.DDDDDDD..'];
const UPARROW = ['...G...', '..GGG..', '.GGGGG.', 'GGGGGGG', '..GGG..', '..GGG..', '..GGG..'];

/** Verb on the progress label, per kind. */
export const VERBS = {
  build: 'BUILD', run: 'RUN', test: 'TEST', check: 'CHECK', clippy: 'CLIPPY', clean: 'CLEAN', new: 'NEW', add: 'ADD',
  remove: 'REMOVE', update: 'UPDATE', doc: 'DOC', fmt: 'FMT', publish: 'PUBLISH', install: 'INSTALL', bench: 'BENCH',
  fix: 'FIX', search: 'SEARCH', rustc: 'RUSTC', rustup: 'RUSTUP', cargo: 'CARGO',
};

const work = {
  build(p, t) {
    const hit = frame(t, 300);
    p.clawR.y = hit ? 3 : -6; p.clawR.open = false; p.lookX = 1;
    front(p, (b, f) => {
      art(b, CRATE, f.cx + 17, GROUND - 6);
      art(b, CRATE, f.cx + 19, GROUND - 12);
      const y = f.top + (hit ? 6 : -5);
      line(b, f.cx + 14, f.top + (hit ? 7 : 0), f.cx + 19, y + 2, 'C');
      rect(b, f.cx + 17, y, 6, 3, 'N');
      art(b, GEAR, f.cx - 26, f.top - 2 + frame(t, 200));
    });
  },
  run(p, t) {
    p.legs = frame(t, 90) ? 'walk0' : 'walk1';
    p.bob = frame(t, 180);
    p.clawL.y = frame(t, 180) ? -4 : 1; p.clawR.y = frame(t, 180) ? 1 : -4;
    happy(p);
    front(p, (b, f) => { for (let i = 0; i < 4; i++) rect(b, f.cx - 30 + ((i * 5 - t / 40) % 8), f.top + 2 + i * 3, 5, 1, 'N'); });
  },
  test(p, t) {
    p.clawR.y = -2 + wave(t, 700, 1); p.clawR.open = false; p.lookX = 1;
    p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, FLASK, f.cx + 15, f.top - 2 + wave(t, 700, 1));
      for (let i = 0; i < 3; i++) set(b, f.cx + 17 + (i % 2), f.top - 4 - ((t / 90 + i * 4) % 9), 'G');
      art(b, BOARD, f.cx - 24, f.top + 2);
      const ticks = frame(t, 500, 4);
      for (let i = 0; i < ticks; i++) set(b, f.cx - 20, f.top + 4 + i * 2, 'G');
    });
  },
  check(p, t) {
    const x = wave(t, 2000, 8);
    p.clawR.y = -1; p.mouth = 'flat';
    p.lookX = x > 2 ? 1 : x < -2 ? -1 : 0;
    front(p, (b, f) => art(b, GLASS, f.cx + x - 2, f.top + 2));
  },
  clippy(p, t) {
    p.clawR.y = 1; p.clawR.open = false; p.lookY = 1; p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, SPECS, f.cx - 6, f.top + 3);
      art(b, BOARD, f.cx + 15, f.top + 1);
      line(b, f.cx + 14, f.top + 6, f.cx + 17 + frame(t, 150, 3), f.top + 3 + frame(t, 400, 3), 'Y');
    });
  },
  clean(p, t) {
    const swing = wave(t, 450, 4);
    p.clawR.y = 1; p.clawR.open = false; p.lookX = 1; p.lookY = 1;
    p.dx = wave(t, 1800, 4);
    front(p, (b, f) => {
      line(b, f.cx + 14, f.top + 4, f.cx + 18 + swing, GROUND - 4, 'C');
      rect(b, f.cx + 15 + swing, GROUND - 3, 7, 3, 'Y');
      for (let i = 0; i < 12; i++) set(b, f.cx + 20 + swing + ((i * 5 + t / 50) % 14), GROUND - 1 - ((i * 7 + t / 90) % 8), i % 2 ? 'N' : 'T');
    });
  },
  new(p, t) {
    p.dx = -6; p.lookX = 1;
    const open = t % 2600 > 900;
    p.clawR.y = open ? -5 : 1;
    if (open) happy(p); else p.mouth = 'open';
    front(p, (b, f) => {
      art(b, CRATE, f.cx + 18, GROUND - 6);
      if (!open) return;
      rect(b, f.cx + 16, GROUND - 9, 4, 2, 'C'); rect(b, f.cx + 24, GROUND - 9, 4, 2, 'C');
      const up = Math.min(12, (t % 2600 - 900) / 80);
      rect(b, f.cx + 21, GROUND - 7 - up, 1, 5, 'G'); set(b, f.cx + 20, GROUND - 6 - up, 'G'); set(b, f.cx + 22, GROUND - 7 - up, 'G');
      for (let i = 0; i < 6; i++) if (frame(t + i * 90, 180)) set(b, f.cx + 17 + i * 2, GROUND - 10 - ((i * 5) % 9), 'Y');
    });
  },
  add(p, t) {
    const u = (t % 1800) / 1800;
    const caught = u > 0.55;
    p.clawL.y = -7; p.clawR.y = -7; p.lookY = -1;
    p.bob = caught && u < 0.7 ? 2 : 0;
    if (caught) happy(p); else p.mouth = 'open';
    front(p, (b, f) => art(b, CRATE, f.cx - 4, caught ? f.top - 6 : 18 + (u / 0.55) * (f.top - 24)));
  },
  remove(p, t) {
    const u = (t % 1700) / 1700;
    p.clawR.y = u < 0.4 ? -3 : -8; p.lookX = 1;
    p.mouth = u < 0.4 ? 'flat' : 'grin';
    front(p, (b, f) => {
      const v = Math.max(0, (u - 0.4) / 0.6);
      art(b, CRATE, f.cx + 13 + v * 30, f.top - 4 - Math.sin(v * Math.PI) * 14 + v * v * 18);
    });
  },
  update(p, t) {
    p.clawL.y = -6 + wave(t, 800, 3); p.clawR.y = -6 - wave(t, 800, 3); p.lookY = -1;
    front(p, (b, f) => {
      for (let i = 0; i < 16; i++) {
        if (i % 8 > 5) continue;
        const a = t / 300 + (i * Math.PI) / 8;
        rect(b, f.cx - 1 + Math.cos(a) * 7, f.top - 9 + Math.sin(a) * 6, 2, 2, i < 8 ? 'B' : 'G');
      }
    });
  },
  doc(p, t) {
    p.clawL.x = 4; p.clawL.y = 4; p.clawL.open = false; p.clawR.open = false;
    p.clawR.x = 5 + frame(t, 160, 3); p.clawR.y = 3 + frame(t, 260);
    p.lookY = 1; p.mouth = 'tongue';
    front(p, (b, f) => {
      art(b, BOOK, f.cx - 6, f.top + 8);
      line(b, f.cx + 2 + frame(t, 160, 3), f.top + 9, f.cx + 9, f.top + 2, 'W');
    });
  },
  fmt(p, t) {
    p.clawR.y = wave(t, 600, 3); p.lookX = 1;
    p.dx = -6; p.mouth = 'flat';
    front(p, (b, f) => {
      const tidy = Math.min(1, (t % 3200) / 2200);
      for (let i = 0; i < 5; i++) {
        const mess = [7, -3, 5, -5, 2][i] * (1 - tidy);
        rect(b, f.cx + 18 + mess, GROUND - 3 - i * 3, 10, 2, ['B', 'V', 'G', 'Y', 'R'][i]);
      }
    });
  },
  publish(p, t) {
    p.dx = -8; p.lookX = 1; p.lookY = -1;
    const go = t > 1400;
    p.mouth = go ? 'open' : 'flat';
    if (go) p.clawL.y = -7;
    front(p, (b, f) => {
      const y = GROUND - 7 - (go ? (((t - 1400) % 2400) / 55) : 0);
      art(b, ROCKET, f.cx + 20, y);
      if (go) for (let i = 0; i < 9; i++) set(b, f.cx + 22 + (i % 3) + wave(t + i * 90, 250, 1), y + 7 + ((t / 30 + i * 3) % 8), i % 2 ? 'Y' : 'R');
    });
  },
  install(p, t) {
    const u = Math.min(1, (t % 3200) / 2400);
    p.dx = -6; p.lookX = 1; p.lookY = u < 1 ? -1 : 1;
    if (u >= 1) happy(p);
    front(p, (b, f) => {
      const x = f.cx + 18 + wave(t, 900, u < 1 ? 2 : 0);
      const y = 27 + u * (GROUND - 33);
      if (u < 1) { rect(b, x - 1, y - 9, 10, 2, 'R'); rect(b, x - 3, y - 7, 14, 2, 'W'); line(b, x - 3, y - 5, x, y, 'N'); line(b, x + 10, y - 5, x + 7, y, 'N'); }
      art(b, CRATE, x, y);
    });
  },
  bench(p, t) {
    work.run(p, t);
    p.eyes = 'angry'; p.mouth = 'flat';
    front(p, (b, f) => art(b, WATCH, f.cx + 17, f.top - 8));
  },
  fix(p, t) {
    const turn = frame(t, 280);
    p.clawR.y = turn ? 2 : -3; p.clawR.open = false; p.lookX = 1; p.mouth = 'tongue';
    front(p, (b, f) => { art(b, WRENCH, f.cx + 15, f.top + (turn ? 4 : -1)); art(b, GEAR, f.cx + 21, GROUND - 7); });
  },
  search(p, t) {
    const sweep = wave(t, 2400, 1);
    p.lookX = sweep; p.dx = sweep * 6;
    p.clawL.y = -2; p.clawL.x = 4;
    front(p, (b, f) => art(b, GLASS, f.cx - 9 + sweep * 3, f.top + 1));
  },
  rustc(p, t) {
    const hit = frame(t, 320);
    p.dx = -6; p.clawR.y = hit ? 4 : -7; p.clawR.open = false; p.lookX = 1; p.mouth = 'grin';
    front(p, (b, f) => {
      art(b, ANVIL, f.cx + 17, GROUND - 5);
      rect(b, f.cx + 17, f.top + (hit ? 7 : -5), 6, 3, 'N');
      if (hit) for (const [dx, dy] of [[14, 6], [26, 6], [24, 3], [16, 3]]) set(b, f.cx + dx, f.top + dy, 'Y');
    });
  },
  rustup(p, t) {
    p.clawL.y = -7; p.clawR.y = -7; p.lookY = -1; happy(p);
    front(p, (b, f) => art(b, UPARROW, f.cx - 4, f.top - 8 - ((t / 110) % 5)));
  },
  cargo(p, t) {
    p.clawL.y = -8; p.clawR.y = -8;
    p.legs = frame(t, 180) ? 'walk0' : 'walk1';
    p.dx = wave(t, 2200, 5);
    front(p, (b, f) => art(b, CRATE, f.cx - 4, f.top - 6 + frame(t, 360)));
  },
};

/** The progress bar and its label, drawn in pixels above Ferris. */
export function hud(p, t, { label, fraction, color = 'O' }) {
  front(p, (b) => {
    const wide = Math.max(textWidth(label) + 4, 36);
    const x = Math.floor((W - wide) / 2);
    rect(b, x, 4, wide, 13, '#1c1c1cee');
    text(b, label, Math.floor((W - textWidth(label)) / 2), 5, 'W');
    rect(b, x + 2, 12, wide - 4, 3, 'D');
    const room = wide - 4;
    if (fraction === null) {
      const at = Math.floor(t / 45) % (room + 8);
      for (let i = 0; i < 8; i++) if (at - i >= 0 && at - i < room) rect(b, x + 2 + at - i, 12, 1, 3, color);
    } else rect(b, x + 2, 12, Math.round(room * Math.min(1, Math.max(0, fraction))), 3, color);
  });
}

export function jobLabel(job) {
  const verb = VERBS[job.kind] || 'CARGO';
  if (job.state === 'ok') return job.kind === 'test' && job.passed ? `${job.passed} PASSED` : `${verb} OK`;
  if (job.state === 'fail') return job.kind === 'test' && job.failed ? `${job.failed} FAILED` : `${verb} FAIL`;
  if (job.state === 'stopped') return `${verb} STOP`;
  if (job.phase === 'running') return 'RUNNING';
  if (job.phase === 'download') return 'FETCHING';
  return job.total ? `${verb} ${job.done}/${job.total}` : verb;
}

/** The animation for a job that is still running. */
export function working(job) {
  const kind = job.phase === 'running' ? 'run' : work[job.kind] ? job.kind : 'cargo';
  return { id: `job-${kind}`, label: kind, ms: Infinity, run(p, t) {
    work[kind](p, t);
    const fraction = job.total && job.phase !== 'running' ? job.done / job.total : null;
    hud(p, t, { label: jobLabel(job), fraction, color: job.phase === 'running' ? 'G' : 'O' });
  } };
}

export const RESULTS = {
  ok: { id: 'result-ok', label: 'Success', ms: 3800, run(p, t) {
    happy(p);
    p.clawL.y = -8 - frame(t, 200); p.clawR.y = -8 - frame(t, 200);
    p.dy = -Math.round(Math.abs(Math.sin(t / 190)) * 4);
    front(p, (b) => {
      for (let i = 0; i < 18; i++) set(b, (i * 23) % W, 18 + ((t / 40 + i * 17) % (GROUND - 20)), ['R', 'Y', 'G', 'B', 'V', 'P'][i % 6]);
    });
  } },
  fail: { id: 'result-fail', label: 'Failure', ms: 4600, run(p, t) {
    p.eyes = t < 1200 ? 'wide' : 'half';
    p.mouth = 'wavy'; p.bob = t < 1200 ? 0 : 2;
    p.clawL.y = t < 1200 ? -5 : 5; p.clawR.y = t < 1200 ? -5 : 5;
    front(p, (b, f) => {
      for (const [dx, w, dy] of [[-8, 16, 2], [-5, 9, 0], [-11, 22, 4]]) rect(b, f.cx + dx, f.top - 11 + dy, w, 3, 'N');
      for (let i = 0; i < 6; i++) rect(b, f.cx - 9 + i * 3 + (i % 2), f.top - 4 + ((t / 60 + i * 3) % 6), 1, 2, 'B');
    });
  } },
  stopped: { id: 'result-stopped', label: 'Stopped', ms: 2400, run(p, t) {
    p.mouth = 'flat'; p.lookY = t > 800 ? -1 : 0;
    p.clawL.y = t < 1400 ? -3 : 0; p.clawR.y = t < 1400 ? -3 : 0;
  } },
};

export function result(job) {
  const base = RESULTS[job.state] || RESULTS.stopped;
  const color = job.state === 'ok' ? 'G' : job.state === 'fail' ? 'R' : 'N';
  return { ...base, run(p, t) {
    base.run(p, t);
    hud(p, t, { label: jobLabel(job), fraction: 1, color });
  } };
}
