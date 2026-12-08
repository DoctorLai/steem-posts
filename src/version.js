import { execFileSync } from 'node:child_process';

const SHA_RE = /^[0-9a-f]{7,40}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Describes the revision a site is built from, shown as
 * `Version: 2026-12-08 (7712d43)`: the commit date and short commit hash.
 *
 * The commit is read from git (the checked-out tree is what gets deployed);
 * `GITHUB_SHA` is only a fallback because it can lag behind when a workflow
 * commits new data before building. Without git, the build date is used.
 *
 * @param {object} [options]
 * @param {string} [options.cwd] repository directory.
 * @param {Record<string, string | undefined>} [options.env]
 * @param {Date} [options.now] used when the commit date is unknown.
 * @param {(args: string[]) => string} [options.git] runs git and returns stdout (tests).
 * @returns {{date: string, sha: string, shortSha: string, label: string}}
 */
export function getVersionInfo({
  cwd = process.cwd(),
  env = process.env,
  now = new Date(),
  git,
} = {}) {
  const run =
    git ??
    ((args) =>
      execFileSync('git', args, {
        cwd,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }));
  const attempt = (args) => {
    try {
      return String(run(args)).trim();
    } catch {
      return '';
    }
  };

  let sha = attempt(['rev-parse', 'HEAD']);
  if (!SHA_RE.test(sha)) sha = String(env.GITHUB_SHA ?? '').trim();
  if (!SHA_RE.test(sha)) sha = '';
  let date = sha ? attempt(['show', '-s', '--format=%cs', sha]) : '';
  if (!DATE_RE.test(date)) date = now.toISOString().slice(0, 10);

  const shortSha = sha.slice(0, 7);
  return {
    date,
    sha,
    shortSha,
    label: shortSha ? `${date} (${shortSha})` : date,
  };
}
