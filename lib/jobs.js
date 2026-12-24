// Follows the commands and tasks Ferris acts out, from start to exit code.
const vscode = require('vscode');
const { parseCommand, showsProgress, progressReader, stateFor } = require('./parse.js');

const POST_EVERY = 150; // ms between two updates of the progress bar
const NPM_WATCH = 30000; // a script that has not started cargo by then is most likely a server
const LAST_LINES = 200; // output can arrive a moment after the command is over

/** Posts `{ type: 'job', job }` when a command begins, gets further, ends, or is 'gone' with its terminal. */
function createJobs(post) {
  const jobs = new Map(); // shell or task execution -> { job, terminal }
  const listeners = [];
  let lastId = 0;

  // quiet ones have no scene, only a reaction when they succeed
  const tell = (job) => job.quiet || post({ type: 'job', job });

  function begin(key, command, terminal) {
    const job = { id: ++lastId, ...command, state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
    jobs.set(key, { job, terminal });
    tell(job);
    return job;
  }

  function finish(key, exitCode) {
    setTimeout(() => {
      const job = jobs.get(key)?.job;
      if (!jobs.delete(key)) return;
      job.state = stateFor(exitCode);
      tell(job);
      for (const listener of listeners) listener(job);
    }, LAST_LINES);
  }

  async function follow(execution, job) {
    const feed = progressReader(job);
    const until = job.kind === 'npm' ? Date.now() + NPM_WATCH : Infinity;
    let sent = 0;
    let timer;
    const send = () => {
      timer = undefined;
      sent = Date.now();
      if (jobs.has(execution)) tell(job);
    };
    for await (const chunk of execution.read()) {
      if (!jobs.has(execution) || (Date.now() > until && !job.total)) return;
      const news = feed(chunk);
      if (news === 'over') {
        clearTimeout(timer);
        return send(); // from here on it is the output of your program, which is none of his business
      }
      if (!news || timer) continue;
      const wait = sent + POST_EVERY - Date.now();
      if (wait > 0) timer = setTimeout(send, wait);
      else send();
    }
  }

  function started({ terminal, execution }) {
    const command = parseCommand(execution.commandLine.value);
    if (!command) return;
    const job = begin(execution, command, terminal);
    // without output there is no progress bar, nothing worse
    if (showsProgress(command)) follow(execution, job).catch(() => {});
  }

  function closed(terminal) {
    for (const [key, entry] of jobs) {
      if (entry.terminal !== terminal) continue;
      jobs.delete(key);
      tell({ ...entry.job, state: 'gone' });
    }
  }

  const disposables = [
    vscode.window.onDidStartTerminalShellExecution(started),
    vscode.window.onDidEndTerminalShellExecution((e) => finish(e.execution, e.exitCode)),
    vscode.window.onDidCloseTerminal(closed),
    // background tasks are watchers that never finish
    vscode.tasks.onDidStartTaskProcess(({ execution }) => execution.task.isBackground || begin(execution, { kind: 'task' })),
    vscode.tasks.onDidEndTaskProcess((e) => finish(e.execution, e.exitCode)),
  ];

  return {
    /** The running commands he can act out, oldest first. */
    running: () => [...jobs.values()].map((entry) => entry.job).filter((job) => !job.quiet),
    onFinished: (listener) => listeners.push(listener),
    disposables,
  };
}

module.exports = { createJobs };
