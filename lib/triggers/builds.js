// Every hundredth successful `cargo build`, counted across sessions.
const EVERY = 100;

module.exports = ({ emit, jobs, context }) => {
  jobs.onFinished((job) => {
    if (job.kind !== 'build' || job.state !== 'ok') return;
    const count = context.globalState.get('builds', 0) + 1;
    context.globalState.update('builds', count);
    if (count % EVERY === 0) emit('trophy');
  });
  return { disposables: [] };
};
