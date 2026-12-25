// The extension itself on a stand-in for VS Code: what it sends to the view, and when.
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import Module, { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));

/** An event of the VS Code API: call it to listen, `fire` it to tell everyone. */
const event = () => {
  const listeners = [];
  return Object.assign((listener) => (listeners.push(listener), { dispose() {} }), { fire: (e) => listeners.forEach((listener) => listener(e)) });
};
/** An API namespace whose events come into being when somebody asks for them. */
const namespace = (own = {}) => new Proxy(own, { get: (target, name) => (target[name] ??= /^on(Did|Will)/.test(name) ? event() : undefined) });

/** Starts the extension with a visible view. */
function start({ stored = {}, unfolded, settings = {}, git } = {}) {
  const terminal = { creationOptions: {} };
  const commands = {};
  const executed = [];
  const sent = [];
  let provider;
  const vscode = {
    window: namespace({ state: { active: true, focused: true }, activeColorTheme: { kind: 2 }, registerWebviewViewProvider: (id, p) => (provider = p) }),
    workspace: namespace({ getConfiguration: () => ({ get: (key) => settings[key], update: async (key, value) => (settings[key] = value) }) }),
    languages: namespace({ getDiagnostics: () => vscode.problems }),
    problems: [],
    tasks: namespace(),
    debug: namespace({ registerDebugAdapterTrackerFactory: () => ({ dispose() {} }) }),
    extensions: namespace({ getExtension: () => git && { isActive: true, exports: { enabled: true, getAPI: () => ({ repositories: [git], onDidOpenRepository: event() }) } } }),
    commands: { registerCommand: (name, run) => (commands[name] = run), executeCommand: async (name) => executed.push(name) },
    Uri: { joinPath: (...parts) => parts.join('/') },
    DiagnosticSeverity: { Error: 0 }, ColorThemeKind: { Light: 1, HighContrastLight: 4 }, ConfigurationTarget: { Global: 1 },
    TextDocumentSaveReason: { Manual: 1 }, TextDocumentChangeReason: { Undo: 1, Redo: 2 },
  };
  const load = Module._load;
  Module._load = (id, ...rest) => (id === 'vscode' ? vscode : load(id, ...rest));
  for (const file of Object.keys(require.cache)) if (!file.includes('node_modules')) delete require.cache[file];
  require('../extension.js').activate({
    subscriptions: [], extensionUri: 'ext', globalState: { get: (key, fallback) => stored[key] ?? fallback, update: async (key, value) => (stored[key] = value) },
    workspaceState: { get: () => unfolded, update: async (key, value) => (unfolded = value) },
  });
  Module._load = load;

  const fromView = event();
  const view = { visible: true, onDidDispose: event(), webview: { cspSource: 'CSP', asWebviewUri: (uri) => uri, onDidReceiveMessage: fromView, postMessage: (message) => sent.push(structuredClone(message)) } };
  provider.resolveWebviewView(view);
  fromView.fire({ type: 'ready' });
  return {
    vscode, terminal, commands, executed, stored, settings, view, fromView, sent,
    /** What was sent since the last call. */
    news: () => sent.splice(0),
    run(line) {
      const chunks = [];
      let more = () => {};
      const execution = {
        commandLine: { value: line },
        async *read() {
          for (;;) {
            execution.reads = true;
            while (chunks.length) yield chunks.shift();
            await new Promise((resolve) => (more = resolve));
          }
        },
        print: (text) => (chunks.push(text), more(), settle()),
        end: (exitCode) => {
          vscode.window.onDidEndTerminalShellExecution.fire({ execution, exitCode });
          mock.timers.tick(300);
        },
      };
      vscode.window.onDidStartTerminalShellExecution.fire({ terminal, execution });
      return execution;
    },
  };
}
/** With an open Git repository; change `git.state`, then fire `watch`. */
function withGit() {
  const watch = event();
  const git = {
    commitDate: new Date(0),
    state: { HEAD: { name: 'main', commit: 'a', upstream: {}, ahead: 0, behind: 0 }, mergeChanges: [], onDidChange: watch },
    getCommit: async () => ({ parents: [], commitDate: git.commitDate }),
  };
  return { ...start({ git }), git, watch };
}
const settle = async () => { for (let i = 0; i < 20; i++) await null; };
const events = (messages) => messages.filter((m) => m.type === 'event').map((m) => m.id);

test.beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'], now: 1e12 }));
test.afterEach(() => mock.timers.reset());

test('every command of the manifest is registered', async () => {
  const { commands, executed } = start();
  await settle();
  assert.deepEqual(Object.keys(commands).sort(), manifest.contributes.commands.map((c) => c.command).sort());
  assert.deepEqual(executed, ['ferris.view.focus'], 'his section is opened the first time');
  const again = start({ unfolded: true });
  await settle();
  assert.deepEqual(again.executed, [], 'and then left as it is');
});

test('the size stays between 1 and 5', () => {
  const { commands, settings } = start({ settings: { size: 4.5 } });
  commands['ferris.bigger']();
  assert.equal(settings.size, 5);
  commands['ferris.bigger']();
  assert.equal(settings.size, 5);
  commands['ferris.size.tiny']();
  commands['ferris.smaller']();
  assert.equal(settings.size, 1);
});

test('the page allows nothing but its own script and style', () => {
  const { view } = start();
  const [, csp] = /Content-Security-Policy" content="([^"]+)"/.exec(view.webview.html);
  assert.match(csp, /^default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'nonce-[\w+/=]+'; style-src CSP;$/);
  assert.ok(!/https?:/.test(view.webview.html));
  assert.deepEqual(view.webview.options.localResourceRoots, ['ext/dist']);
});

test('messages from the page other than "ready" are ignored', () => {
  const { fromView, news } = start();
  assert.equal(news()[0].type, 'state');
  for (const message of [null, 'ready', { type: 'state' }, {}]) fromView.fire(message);
  assert.deepEqual(news(), []);
});

test('cargo run is followed until the program starts, and not a line further', async () => {
  const { run, news } = start();
  news();
  const execution = run('cargo run');
  await settle();
  await execution.print('    Building [=>   ] 1/40: a\r');
  await execution.print('    Building [===> ] 39/40: b\r'); // sent a little later, not to flood the page
  mock.timers.tick(200);
  await execution.print('     Running `target/debug/demo`\r\n');
  await execution.print('test result: ok. 3 passed; 0 failed\r\n');
  execution.end(0);
  assert.deepEqual(news().map(({ job }) => [job.state, job.phase, job.done, job.passed]), [
    ['running', '', 0, 0], ['running', '', 1, 0], ['running', '', 39, 0], ['running', 'running', 39, 0], ['ok', 'running', 39, 0],
  ]);
});

test('the last progress before a silence arrives too', async () => {
  const { run, news } = start();
  const execution = run('cargo build');
  await settle();
  await execution.print(' Downloaded serde v1.0\n');
  await execution.print('   Compiling serde v1.0\n    Building [>   ] 0/2: serde\r');
  news();
  mock.timers.tick(150);
  assert.deepEqual(news().map(({ job }) => [job.phase, job.total]), [['', 2]]);
  await execution.print('    Building [=>  ] 1/2: demo\r');
  execution.end(0);
  mock.timers.tick(1000);
  assert.deepEqual(news().map(({ job }) => job.state), ['running', 'ok'], 'nothing follows the end');
});

test('a program started by another cargo command is not read either', async () => {
  const { run, news } = start();
  const execution = run('cargo watch -x run');
  await settle();
  await execution.print("[Running 'cargo run']\n    Building [=>  ] 1/2: demo\r\n     Running `target/debug/demo`\n");
  assert.equal(news().at(-1).job.phase, 'running');
  await execution.print('test result: ok. 3 passed; 0 failed\n');
  mock.timers.tick(1000);
  assert.deepEqual(news(), []);
});

test('only output that may contain cargo progress is read', async () => {
  const { run } = start();
  const read = async (line) => {
    const execution = run(line);
    await settle();
    return Boolean(execution.reads);
  };
  assert.deepEqual(await Promise.all(['cargo build', 'npm run tauri dev', 'git status', 'rustup update', 'git push'].map(read)), [true, true, false, false, false]);
});

test('a server started with npm is not read for long, a cargo build in there is', async () => {
  const { run, news } = start();
  const server = run('npm run dev');
  const build = run('npm run tauri build');
  await settle();
  await build.print('    Building [=>   ] 1/40: a\r');
  mock.timers.tick(31000);
  news();
  await server.print('    Building [=>   ] 1/40: a\r');
  assert.deepEqual(news(), []);
  await build.print('    Building [==>  ] 20/40: b\r');
  assert.deepEqual(news().map(({ job }) => job.done), [20]);
});

test('a closed terminal takes its commands with it', async () => {
  const { run, news, vscode, terminal } = start();
  const execution = run('cargo build');
  news();
  vscode.window.onDidCloseTerminal.fire(terminal);
  assert.equal(news()[0].job.state, 'gone');
  execution.end(130);
  assert.deepEqual(news(), []);
});

test('a page that is rebuilt hears about running commands and what it missed', () => {
  const { run, news, view, fromView, vscode } = start();
  run('cargo build');
  run('git push').end(0);
  assert.deepEqual(events(news()), ['push']);
  view.visible = false;
  vscode.workspace.onDidCreateFiles.fire();
  assert.deepEqual(events(news()), []);
  view.visible = true;
  fromView.fire({ type: 'ready' });
  const [state, ...rest] = news();
  assert.deepEqual(state.jobs.map((job) => job.kind), ['build']);
  assert.deepEqual(events(rest), ['created']);
});

test('after a pull he hauls the rope, also without a fetch before', async () => {
  const { watch, git, news } = withGit();
  await settle();
  const pull = async (madeAgo) => {
    git.commitDate = new Date(Date.now() - madeAgo);
    git.state.HEAD = { ...git.state.HEAD, commit: `${git.state.HEAD.commit}+` };
    watch.fire();
    await settle();
    mock.timers.tick(20000);
    return events(news());
  };
  mock.timers.tick(5000);
  news();
  assert.deepEqual(await pull(3600000), ['pull']);
  assert.deepEqual(await pull(2000), [], 'committed and pushed at once');
});

test('the same thing twice in a row is reported once', () => {
  const { vscode, news } = start();
  const rename = () => vscode.workspace.onDidRenameFiles.fire();
  rename();
  rename();
  assert.deepEqual(events(news()), ['renamed']);
  mock.timers.tick(6000);
  rename();
  assert.deepEqual(events(news()), ['renamed']);
});

test('errors count once they have settled', () => {
  const { vscode, news } = start();
  const change = (severity) => {
    vscode.problems = severity === undefined ? [] : [[{}, [{ severity }]]];
    vscode.languages.onDidChangeDiagnostics.fire();
  };
  news();
  change(0);
  mock.timers.tick(2000);
  change();
  mock.timers.tick(2000);
  change(0);
  mock.timers.tick(2900);
  assert.deepEqual(events(news()), [], 'they flicker while you type');
  mock.timers.tick(200);
  assert.deepEqual(events(news()), ['errors']);
  change(1); // a warning
  mock.timers.tick(3100);
  assert.deepEqual(events(news()), ['errorsFixed']);
});

test('the page hears when the window gets or loses the focus', () => {
  const { vscode, news, fromView } = start();
  assert.equal(news().find((m) => m.type === 'state').focused, true);
  vscode.window.state.focused = false;
  vscode.window.onDidChangeWindowState.fire(vscode.window.state);
  assert.deepEqual(news().filter((m) => m.type === 'focus'), [{ type: 'focus', focused: false }]);
  fromView.fire({ type: 'ready' });
  assert.equal(news().find((m) => m.type === 'state').focused, false);
});

test('reading without touching anything is not being away', () => {
  const { news } = start();
  news();
  mock.timers.tick(20 * 60000); // the window stays active
  assert.deepEqual(events(news()), []);
});

test('five quiet minutes make him doze, the next sign of you wakes him, an hour of work asks for a break', () => {
  const { vscode, news, fromView } = start();
  const { state } = vscode.window;
  const move = () => vscode.window.onDidChangeTextEditorSelection.fire({ selections: [{}] });
  news();
  state.active = false;
  vscode.window.onDidChangeWindowState.fire(state);
  mock.timers.tick(4 * 60000);
  move();
  mock.timers.tick(4 * 60000);
  assert.deepEqual(events(news()), []);
  mock.timers.tick(2 * 60000);
  assert.deepEqual(events(news()), ['dozing']);
  vscode.window.onDidChangeWindowState.fire(state); // losing the focus is no sign of you
  fromView.fire({ type: 'ready' });
  assert.equal(news().find((m) => m.type === 'state').resting, 'dozing');
  move();
  assert.deepEqual(events(news()), ['wake']);
  for (let minute = 0; minute < 66; minute++) {
    move();
    mock.timers.tick(60000);
  }
  assert.deepEqual(events(news()), ['takeBreak']);
});

test('nothing you type or run is stored or sent', () => {
  const root = new URL('../', import.meta.url);
  const inside = (dir) => readdirSync(new URL(dir, root), { recursive: true }).filter((file) => file.endsWith('.js')).map((file) => dir + file);
  const source = ['extension.js', ...inside('lib/'), ...inside('webview/')].map((file) => readFileSync(new URL(file, root), 'utf8')).join('\n');
  const all = (pattern) => [...new Set([...source.matchAll(pattern)].map(([, found]) => found))].sort();

  assert.deepEqual(all(/require\('([^.][^']*)'\)/g), ['node:crypto', 'vscode']); // no http, no files, no processes
  assert.deepEqual(all(/(\bimport\(|\bfetch\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|openExternal|TelemetryLogger|Storage\b|indexedDB)/g), []);
  assert.deepEqual(all(/globalState\.update\('(\w+)'/g), ['builds']);
  assert.deepEqual(all(/(\w+State\.update\(|\.setState\(.*)/g), ['.setState({ spot, specialAt: brain.specialAt });', 'globalState.update(', 'workspaceState.update(']);
});
