// Commits, pushes, pulls, merge conflicts and branch switches, from the built-in Git extension (so the Source
// Control buttons count too), plus `git commit` / `git push` typed in the terminal.

const MINUTE = 60000;

/** What happened between two looks at a repository. `now.age` is how long ago its commit was made, in ms. */
function changes(old, now) {
  const found = [];
  if (now.conflicts > 0 && old.conflicts === 0) found.push('conflict');
  if (now.conflicts === 0 && old.conflicts > 0) found.push('conflictSolved');
  if (old.branch && now.branch && old.branch !== now.branch) found.push('branch');
  else if (old.commit !== now.commit) {
    if (now.upstream && now.behind < old.behind) found.push('pull'); // even if it took a merge commit
    // without an upstream there is no "ahead" count, so look at the parent instead
    else if (now.upstream ? now.ahead > old.ahead : now.parents?.includes(old.commit)) found.push('commit');
    // up to date before and after: pulled without a fetch before, unless you have just committed and pushed at once
    else if (now.upstream && !old.ahead && !now.ahead && !now.behind && !(now.age < MINUTE)) found.push('pull');
  } else if (now.upstream && (!old.upstream || (old.ahead > 0 && now.ahead === 0 && old.behind === now.behind))) found.push('push');
  return found;
}

function snapshot(repo) {
  const head = repo.state.HEAD;
  if (!head?.commit) return null;
  return { branch: head.name, commit: head.commit, upstream: Boolean(head.upstream), ahead: head.ahead || 0, behind: head.behind || 0, conflicts: repo.state.mergeChanges.length };
}

module.exports = ({ vscode, emit, jobs }) => {
  const disposables = [];
  const report = (id) => emit(id, 15); // the terminal and the Git extension both see a push

  function watch(repo) {
    let old = snapshot(repo);
    const openedAt = Date.now();
    disposables.push(repo.state.onDidChange(async () => {
      const now = snapshot(repo);
      const before = old;
      if (!now) return;
      old = now;
      if (!before || Date.now() - openedAt < 3000) return; // still loading
      if (now.commit !== before.commit) {
        const commit = await repo.getCommit(now.commit).catch(() => null);
        now.parents = commit?.parents;
        now.age = Date.now() - commit?.commitDate;
      }
      changes(before, now).forEach(report);
    }));
  }

  (async () => {
    const extension = vscode.extensions.getExtension('vscode.git');
    const git = extension && (extension.isActive ? extension.exports : await extension.activate());
    if (!git?.enabled) return;
    const api = git.getAPI(1);
    api.repositories.forEach(watch);
    disposables.push(api.onDidOpenRepository(watch));
  })().then(undefined, () => {}); // without Git there is simply nothing to notice

  jobs.onFinished((job) => job.quiet && job.state === 'ok' && report(job.sub));

  // the list grows as repositories open, so dispose it as a whole
  return { disposables: [{ dispose: () => disposables.forEach((d) => d.dispose()) }] };
};
module.exports.changes = changes;
