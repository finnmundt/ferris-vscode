// The ferris.* settings.
const vscode = require('vscode');

const MIN = 1;
const MAX = 5;

const read = () => vscode.workspace.getConfiguration('ferris');
const size = () => Math.min(MAX, Math.max(MIN, Number(read().get('size')) || 2));
const set = (key, value) => read().update(key, value, vscode.ConfigurationTarget.Global);
const setSize = (value) => set('size', Math.min(MAX, Math.max(MIN, value)));
const settings = () => ({ size: size(), roam: read().get('roam') !== false, bubbles: read().get('speechBubbles') === true });

module.exports = { size, set, setSize, settings };
