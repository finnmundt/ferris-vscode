// Follows the commands and tasks Ferris acts out, from start to exit code.
const vscode = require('vscode');
const { parseCommand, progressReader, stateFor } = require('./parse.js');

function createJobs(post) {
  const jobs = new Map(); // shell or task execution -> { job, terminal }
  const listeners = [];
  let lastId = 0;
  const latest = () => [...jobs.values()].map((e) => e.job).filter((job) => !job.quiet).pop();

  function begin(key, command, terminal) {
    const job = { id: ++lastId, ...command, state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
    jobs.set(key, { job, terminal });
    if (!job.quiet) post({ type: 'job', job });
    return job;
  }

  function finish(key, exitCode) {
    // the last lines of output can arrive a moment after the command is over
    setTimeout(() => {
      const job = jobs.get(key)?.job;
      if (!jobs.delete(key)) return;
      job.state = stateFor(exitCode);
      if (!job.quiet) post({ type: 'job', job });
      for (const listener of listeners) listener(job);
      setTimeout(() => latest() && post({ type: 'job', job: latest() }), 6500);
    }, 200);
  }

  function started({ terminal, execution }) {
    const command = parseCommand(execution.commandLine.value);
    if (!command) return;
    const job = begin(execution, command, terminal);
    const feed = progressReader(job);
    (async () => {
      let sent = 0;
      for await (const chunk of execution.read()) {
        if (feed(chunk) && jobs.has(execution) && !job.quiet && Date.now() - sent > 150) {
          sent = Date.now();
          post({ type: 'job', job });
        }
      }
    })().then(undefined, () => {}); // no output means no progress bar, nothing worse
  }

  function closed(terminal) {
    for (const [key, entry] of jobs) {
      if (entry.terminal !== terminal) continue;
      jobs.delete(key);
      post({ type: 'job', job: latest() || null });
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

  return { latest, onFinished: (listener) => listeners.push(listener), disposables };
}

module.exports = { createJobs };
