// The ferris.* settings.
const vscode = require('vscode');

const MIN = 1;
const MAX = 5;

const read = (key) => vscode.workspace.getConfiguration('ferris').get(key);
const clamp = (size) => Math.min(MAX, Math.max(MIN, size));

const set = (key, value) => vscode.workspace.getConfiguration('ferris').update(key, value, vscode.ConfigurationTarget.Global);
const size = () => clamp(Number(read('size')) || 2);
const setSize = (value) => set('size', clamp(value));
const settings = () => ({ size: size(), roam: read('roam') !== false, bubbles: read('speechBubbles') === true });

module.exports = { size, set, setSize, settings };
