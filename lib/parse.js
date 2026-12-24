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
    const words = segment.trim().split(/\s+/);
    while (words.length && (/^[A-Za-z_]\w*=/.test(words[0]) || WRAPPERS.has(words[0]))) words.shift();
    const program = (words.shift() || '').split('/').pop().replace(/\.(exe|cmd)$/, '');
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

const ESCAPES = /\x1b\][^\x07\x1b]*(\x07|\x1b\\)|\x1b\[[0-?]*[ -/]*[@-~]|\x1b[ -/]*[0-~]/g;

/** Feed raw terminal chunks; `job` is updated in place. Returns true when something changed. */
function progressReader(job) {
  let tail = '';
  return (chunk) => {
    const before = JSON.stringify(job);
    const clean = (tail + chunk).replace(ESCAPES, '').replace(/\r/g, '\n');
    // only whole lines count, except for the bar, which cargo redraws without ending the line
    const cut = clean.lastIndexOf('\n') + 1;
    const lines = clean.slice(0, cut);
    tail = (tail + chunk).slice(Math.max((tail + chunk).lastIndexOf('\n'), (tail + chunk).lastIndexOf('\r')) + 1).slice(-400);

    const bars = [...clean.matchAll(/(?:Building|Compiling|Checking|Testing)\s*\[[=> ]*\]\s*(\d+)\/(\d+)/g)];
    if (bars.length) {
      const [, done, total] = bars[bars.length - 1];
      job.done = Number(done);
      job.total = Number(total);
      job.phase = '';
    }
    for (const line of lines.split('\n')) {
      if (/^\s*(Downloading|Downloaded)\b/.test(line)) job.phase = 'download';
      else if (/^\s*(Compiling|Checking)\b/.test(line)) job.phase = '';
      else if (/^\s*Running\s+[`'"]/.test(line) && job.kind === 'run') job.phase = 'running';
      const result = line.match(/^test result: \w+\. (\d+) passed; (\d+) failed/);
      if (result) {
        job.passed += Number(result[1]);
        job.failed += Number(result[2]);
      }
    }
    return JSON.stringify(job) !== before;
  };
}

function stateFor(exitCode) {
  if (exitCode === 0) return 'ok';
  return exitCode === undefined || exitCode === 130 ? 'stopped' : 'fail';
}

module.exports = { parseCommand, progressReader, stateFor };
