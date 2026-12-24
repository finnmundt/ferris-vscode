// The text of a release: the section of CHANGELOG.md for a version, and how to install the file.
//   node dev/notes.mjs v1.5.0
import { readFileSync } from 'node:fs';

const [tag] = process.argv.slice(2);
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const { version } = JSON.parse(read('package.json'));
if (tag !== `v${version}`) throw new Error(`the tag is ${tag}, but package.json says ${version}`);

const section = read('CHANGELOG.md').split(/^## /m).find((part) => part.startsWith(`${version}\n`));
if (!section) throw new Error(`CHANGELOG.md has no section for ${version}`);
const changes = section.slice(version.length).trim().replace(/\n +/g, ' '); // a release keeps line breaks, so undo the wrapping

console.log(`${changes}

To install, download \`ferris-pet.vsix\` below and choose **Install from VSIX...** in the menu of the Extensions view.`);
