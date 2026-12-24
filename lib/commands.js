// The ferris.* commands behind the right-click menu.
const vscode = require('vscode');
const { size, set, setSize } = require('./config.js');
const { VIEW } = require('./view.js');

const SIZES = { tiny: 1, small: 1.5, medium: 2, large: 3, huge: 4, giant: 5 };

function registerCommands(view) {
  const command = (name, run) => vscode.commands.registerCommand(`ferris.${name}`, run);
  const act = (action) => () => view.post({ type: 'do', action });
  return [
    command('show', () => vscode.commands.executeCommand(`${VIEW}.focus`)),
    command('trick', act('trick')),
    command('greet', act('greet')),
    command('nap', act('nap')),
    // two commands per switch, so the menu can name what a click will do
    command('walkingOn', () => set('roam', true)),
    command('walkingOff', () => set('roam', false)),
    command('bubblesOn', () => set('speechBubbles', true)),
    command('bubblesOff', () => set('speechBubbles', false)),
    command('bigger', () => setSize(size() + 0.5)),
    command('smaller', () => setSize(size() - 0.5)),
    ...Object.entries(SIZES).map(([name, value]) => command(`size.${name}`, () => setSize(value))),
  ];
}

module.exports = { registerCommands };
