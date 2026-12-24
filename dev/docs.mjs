// Writes docs/ANIMATIONS.md and its pictures from the animations themselves.
//   npm run docs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { W, H, GROUND } from '../webview/sprite.js';
import { CATALOG, FILES } from './catalog.mjs';
import { COMMANDS, DESCRIPTIONS } from './descriptions.mjs';
import { sheet, picture } from './png.mjs';

const SCALE = 3;
const FOLDER = 'webview/animations/';

const TITLES = { idle: 'Idles', special: 'Specials', click: 'Answers to a click', event: 'Reactions', rust: 'Rust commands', tool: 'Other tools', result: 'Outcomes', move: 'Moving and resting' };
/** What sets off a whole category, for the table at the top and for the animations that do not say otherwise. */
const TRIGGERS = {
  idle: 'Nothing else is going on',
  special: 'Every 1 to 5 minutes, or Do a Trick in the menu',
  click: 'A click',
  event: 'Something happens in VS Code',
  rust: 'A Rust command runs in the terminal',
  tool: 'Git, npm or a VS Code task runs',
  result: 'A command is over',
  move: 'He walks, or you pick him up',
};
const polite = CATALOG.filter(({ anim }) => anim.polite).map(({ id }) => id);
const PRIORITIES = `## What goes first

- **You** can pick him up at any time, and a click gets its answer unless he is in the air. If a command is still
  running afterwards, he goes back to its scene.
- **Commands** interrupt everything else as soon as they start, even the answer to a click. If you are holding him or he
  is in the air, they wait until he has landed. When several are running, he acts out the newest. After 12
  seconds without news he turns away from Git, npm, tasks and programs started by cargo, after a minute from cargo
  itself. He comes back when there is progress.
- **Outcomes** interrupt him as soon as a command is over. They only wait for him to land, to stop being dizzy or to
  finish the outcome before. Even a command that is over at once gets a scene of 4 seconds, or 1.5 for Git, npm and
  tasks. \`git commit\` and \`git push\` have neither scene nor outcome, only a reaction when they succeed.
- **Reactions** interrupt idles, walks and specials, but not while he is off the ground. Otherwise the last three of them
  wait for up to 20 seconds. The polite ones only interrupt idles and walks, and never wait:
  ${polite.map((id) => `\`${id}\``).join(', ')}.
- **Specials** and walks begin when their time has come and he has finished what he was doing. **Idles** fill the rest.

While you are away, he dozes instead of idling. While VS Code is in the background, he sits still, without specials and
walks, but still acts out commands.`;

/** The specials are many, so each file of them gets its own heading. */
const THEMES = {
  moves: 'Moves', daily: 'Daily life', rust: 'Rust and code', fun: 'Fun and games', outdoors: 'Outdoors', sky: 'Up in the air', sport: 'Sport',
  music: 'Music and art', horror: 'Horror', scifi: 'Science fiction', fantasy: 'Fantasy and fairy tales', adventure: 'Adventure and monsters',
  heroes: 'Superheroes', thriller: 'Thriller and mystery', cinema: 'More from the cinema', games: 'Video games', mascots: 'Mascots and other guests',
  code: 'Programmer jokes', museum: 'Art, history and science', show: 'Music, memes and show',
};

/** Where the length is not simply that of the animation. */
const OTHERS = 'for Git, npm and tasks';
const LASTS = {
  sleep: '7 s, as a nap 60 s', 'result-ok': `3.8 s, 2 s ${OTHERS}`, 'result-fail': `4.6 s, 2 s ${OTHERS}`, 'result-stopped': `2.4 s, 2 s ${OTHERS}`,
  walk: 'until he is there', dragged: 'while you hold him', shaken: 'while you shake him', flying: 'until he lands', dozing: 'until you are back',
};

/** In which file each animation is. */
const files = new Map();
for (const file of FILES) {
  for (const found of Object.values(await import(`../${FOLDER}${file}`)).flat()) files.set(found, file);
}
function fileOf({ category, id, anim }) {
  if (category === 'result') return 'jobs/results.js';
  const kind = id.split('/')[0];
  return { rust: `jobs/cargo/${kind}.js`, tool: `jobs/${kind}.js` }[category] || files.get(anim);
}

const nameOf = (id) => `animations/${id.replace('/', '-')}.png`;

function shot({ category, id, anim }) {
  const page = sheet(W * SCALE, H * SCALE, '#2b2b2b');
  page.rect(0, GROUND * SCALE, W * SCALE, 1, '#5a5a5a');
  page.blit(picture(anim, DESCRIPTIONS[category][id][0]), 0, 0, SCALE);
  return page.png();
}

/** Six of them in two rows, for the README. */
function banner(ids) {
  const page = sheet(W * SCALE * 3, H * SCALE * 2, '#2b2b2b');
  ids.forEach((id, i) => {
    const { category, anim } = CATALOG.find((entry) => entry.id === id);
    const [x, y] = [(i % 3) * W * SCALE, Math.floor(i / 3) * H * SCALE];
    page.rect(x, y + GROUND * SCALE, W * SCALE, 1, '#5a5a5a');
    page.blit(picture(anim, DESCRIPTIONS[category][id][0]), x, y, SCALE);
  });
  return page.png();
}

function row(entry) {
  const { category, id, anim } = entry;
  const [, text, trigger] = DESCRIPTIONS[category][id];
  const usual = COMMANDS[id.includes('/') ? id.split('/')[0] : ''] || TRIGGERS[category];
  const lasts = LASTS[id] || (Number.isFinite(anim.ms) ? `${anim.ms / 1000} s` : 'while it runs');
  const file = fileOf(entry);
  return `| ![${anim.label}](${nameOf(id)}) | **${anim.label}**<br>\`${id}\` | ${text} | ${trigger || usual} | ${lasts} | [${file}](../${FOLDER}${file}) |`;
}

const HEAD = '| Picture | Title and ID | What he does | Trigger | Length | File |\n| --- | --- | --- | --- | --- | --- |';

function section(category) {
  const list = CATALOG.filter((entry) => entry.category === category);
  const out = [`## ${TITLES[category]}`];
  if (category === 'move') out.push('When the first terminal opens, he drops in from above. When the last one closes, he waves and sinks into the ground.');
  if (category === 'special') out.push('Many of them nod to a film, a series, a game, a painting or a meme. See if you recognise them. If one is too big for the box, it is shown smaller for as long as it lasts.');
  const groupOf = { rust: ({ id }) => id.split('/')[0], special: ({ anim }) => THEMES[files.get(anim).match(/(\w+)\.js/)[1]] }[category];
  if (!groupOf) return [...out, `${HEAD}\n${list.map(row).join('\n')}`].join('\n\n');
  for (const group of new Set(list.map(groupOf))) out.push(`### ${group}`, `${HEAD}\n${list.filter((entry) => groupOf(entry) === group).map(row).join('\n')}`);
  return out.join('\n\n');
}

const count = (category) => CATALOG.filter((entry) => entry.category === category).length;
const anchor = (title) => title.toLowerCase().replaceAll(' ', '-');

/** Everything that belongs into docs/, by file name. */
export function overview() {
  const markdown = `# All ${CATALOG.length} animations

This page is made by \`npm run docs\`. Change the animations or [dev/descriptions.mjs](../dev/descriptions.mjs) instead.

| Category | Count | Trigger |
| --- | --- | --- |
${Object.keys(TITLES).map((category) => `| [${TITLES[category]}](#${anchor(TITLES[category])}) | ${count(category)} | ${TRIGGERS[category]} |`).join('\n')}

${PRIORITIES}

${Object.keys(TITLES).map(section).join('\n\n')}
`;
  return new Map([
    ['ANIMATIONS.md', markdown],
    ['ferris.png', banner(['build/crane', 'guitar', 'push', 'ufo', 'test/darts', 'garden'])],
    ['specials.png', banner(['shark', 'boulder', 'skyscraper', 'greatwave', 'finefire', 'groupphoto'])],
    ...CATALOG.map((entry) => [nameOf(entry.id), shot(entry)]),
  ]);
}

if (process.argv[1] === import.meta.filename) {
  const docs = new URL('../docs/', import.meta.url);
  const pictures = new URL('animations/', docs);
  rmSync(pictures, { recursive: true, force: true });
  mkdirSync(pictures, { recursive: true });
  for (const [name, content] of overview()) writeFileSync(new URL(name, docs), content);
}
