import { execFileSync, spawnSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const files = ['package.json', 'package-lock.json'];

if (spawnSync('git', ['diff', '--quiet', '--', ...files]).status !== 0) {
  throw new Error('Stage or discard changes to package.json and package-lock.json before committing.');
}

const previous = JSON.parse(git('show', 'HEAD:package.json')).version;
const staged = JSON.parse(git('show', ':package.json')).version;
const lock = JSON.parse(git('show', ':package-lock.json'));

if (lock.version !== staged || lock.packages[''].version !== staged) {
  throw new Error('The staged package.json and package-lock.json versions must match.');
}

if (staged === previous) {
  const result = spawnSync('npm version patch --no-git-tag-version --ignore-scripts', {
    shell: true,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('Failed to bump the package version.');
  git('add', '--', ...files);
}
