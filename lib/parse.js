// Recognises the commands Ferris acts out and reads progress from their output. No VS Code in here.

const ALIASES = { b: 'build', r: 'run', t: 'test', c: 'check', d: 'doc', init: 'new', rm: 'remove', uninstall: 'remove', tree: 'search', info: 'search', fetch: 'update', nextest: 'test' };
const KINDS = new Set(['build', 'run', 'test', 'check', 'clippy', 'clean', 'new', 'add', 'remove', 'update', 'doc', 'fmt', 'publish', 'install', 'bench', 'fix', 'search']);
const FLAGS_WITH_VALUE = new Set(['--color', '--config', '-Z', '-C']);
const WRAPPERS = new Set(['sudo', 'time', 'nice', 'nohup', 'command', 'env']);

const NODE_TOOLS = new Set(['npm', 'npx', 'pnpm', 'yarn']);

/** First word that is not a flag, a flag's value or a toolchain. */
function subcommand(words) {
  for (let i = 0; i < words.length; i++) {
    if (FLAGS_WITH_VALUE.has(words[i]) || words[i] === '-c') i++;
    else if (!words[i].startsWith('-') && !words[i].startsWith('+')) return words[i];
  }
  return '';
}

/**
 * `{ kind }` for a command line worth acting out, otherwise null. Git commands also carry `sub`;
 * `quiet` ones (commit, push) get no working scene, only their own reaction when they succeed.
 */
function parseCommand(commandLine) {
  let rust = null;
  let other = null;
  for (const segment of String(commandLine).split(/&&|\|\||[;|&\n]/)) {
    const all = segment.trim().split(/\s+/);
    const first = all.findIndex((word) => !/^[A-Za-z_]\w*=/.test(word) && !WRAPPERS.has(word));
    const words = all.slice(first + 1);
    const program = (all[first] || '').split('/').pop().replace(/\.(exe|cmd)$/, '');
    // in a chain, the last one is usually the long one
    if (program === 'rustc' || program === 'rustup') rust = { kind: program };
    else if (program === 'cargo') {
      const sub = subcommand(words);
      const kind = ALIASES[sub] || sub;
      rust = { kind: KINDS.has(kind) ? kind : 'cargo' };
    } else if (program === 'git') {
      const sub = subcommand(words);
      other = sub === 'commit' || sub === 'push' ? { kind: 'git', sub, quiet: true } : { kind: 'git', sub };
    } else if (NODE_TOOLS.has(program)) other = { kind: 'npm' };
  }
  return rust || other;
}

/** Only cargo prints progress we can read, also from within an npm script. Other commands are not read. */
const showsProgress = ({ kind }) => kind === 'npm' || kind === 'cargo' || KINDS.has(kind);

/** After these have built a program it takes over the terminal. `cargo` is any other one, such as `cargo watch -x run`. */
const STARTS_PROGRAM = new Set(['run', 'npm', 'cargo']);

const ESCAPES = /\x1b\][^\x07\x1b]*(\x07|\x1b\\)|\x1b\[[0-?]*[ -/]*[@-~]|\x1b[ -/]*[0-~]/g;
const BAR = /(?:Building|Compiling|Checking|Testing)\s*\[[=> ]*\]\s*(\d+)\/(\d+)/g;
const NEWS = /^[ \t]*(?:(Downloading|Downloaded)\b|(Compiling|Checking)\b|(Running)\s+[`'"](?!.*\b(?:rustc|build-script)\b)|test result: \w+\. (\d+) passed; (\d+) failed)/gm;
const LONGEST_LINE = 400; // of an unfinished line, this much is kept until the rest arrives

/** Feed raw terminal chunks; `job` is updated in place. Returns 'news' if something changed, 'over' if a program took over. */
function progressReader(job) {
  let tail = '';
  return (chunk) => {
    const raw = tail + chunk;
    const end = Math.max(raw.lastIndexOf('\n'), raw.lastIndexOf('\r')) + 1;
    tail = raw.slice(end).slice(-LONGEST_LINE);
    const clean = (text) => text.replace(ESCAPES, '').replace(/\r/g, '\n');
    const lines = clean(raw.slice(0, end));

    let news = '';
    const put = (key, value) => {
      if (job[key] !== value) news ||= 'news';
      job[key] = value;
    };
    // cargo redraws the bar without ending the line, so it is the one thing read from an unfinished one
    const [, done, total] = [...(lines + clean(tail)).matchAll(BAR)].at(-1) || [];
    if (total) {
      put('done', Number(done));
      put('total', Number(total));
      put('phase', '');
    }
    for (const [, download, compile, running, passed, failed] of lines.matchAll(NEWS)) {
      if (download) put('phase', 'download');
      else if (compile) put('phase', '');
      else if (running && STARTS_PROGRAM.has(job.kind)) {
        if (job.kind !== 'npm') job.phase = 'running';
        return 'over';
      }
      else if (passed) {
        put('passed', job.passed + Number(passed));
        put('failed', job.failed + Number(failed));
      }
    }
    return news;
  };
}

function stateFor(exitCode) {
  if (exitCode === 0) return 'ok';
  return exitCode === undefined || exitCode === 130 ? 'stopped' : 'fail';
}

module.exports = { parseCommand, showsProgress, progressReader, stateFor };
