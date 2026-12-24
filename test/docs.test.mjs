// The overview in docs/ and the pictures in the README show the animations as they are now.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { inflateSync } from 'node:zlib';
import { CATALOG, length } from '../dev/catalog.mjs';
import { COMMANDS, DESCRIPTIONS } from '../dev/descriptions.mjs';
import { overview } from '../dev/docs.mjs';

const { parseCommand } = createRequire(import.meta.url)('../lib/parse.js');
const docs = new URL('../docs/', import.meta.url);

test('every animation is described, and nothing else', () => {
  const described = Object.entries(DESCRIPTIONS).flatMap(([category, list]) => Object.keys(list).map((id) => `${category} ${id}`));
  assert.deepEqual(described.sort(), CATALOG.map(({ category, id }) => `${category} ${id}`).sort());
  for (const { category, id, anim } of CATALOG) assert.ok(DESCRIPTIONS[category][id][0] < length(anim), `the picture of ${id} is from after its end`);
});

test('the commands named as triggers are recognised', () => {
  for (const [kind, text] of Object.entries(COMMANDS)) {
    for (const [, command] of text.matchAll(/`([^`]+)`/g)) assert.equal(parseCommand(command)?.kind, kind, command);
  }
});

test('docs/ is up to date (if not: npm run docs)', () => {
  const made = overview();
  const files = readdirSync(docs, { recursive: true }).map((file) => file.replaceAll('\\', '/')).filter((file) => /\.\w+$/.test(file));
  assert.deepEqual(files.sort(), [...made.keys()].sort());
  // the compressed bytes may differ from one Node version to the next, the pixels may not
  const pixels = (png) => inflateSync(png.subarray(41, -16));
  for (const [name, content] of made) {
    const file = readFileSync(new URL(name, docs));
    if (name.endsWith('.md')) assert.equal(file.toString(), content);
    else if (name.endsWith('.gif')) assert.ok(file.equals(content), name);
    else assert.ok(pixels(file).equals(pixels(content)), name);
  }
});
