import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../scripts/', import.meta.url));
const repos = [];

afterEach(() => {
  for (const repo of repos.splice(0)) rmSync(repo, { recursive: true, force: true });
});

function fixture() {
  const cwd = mkdtempSync(join(tmpdir(), 'embla-release-hook-'));
  repos.push(cwd);
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: join(cwd, 'no-global-config') };
  delete env.CI;
  const run = (command, args) => execFileSync(command, args, { cwd, env, encoding: 'utf8', stdio: 'pipe' });
  const git = (...args) => run('git', args);
  const writeVersion = (version) => {
    writeFileSync(join(cwd, 'package.json'), `${JSON.stringify({ name: 'hook-fixture', version }, null, 2)}\n`);
    writeFileSync(join(cwd, 'package-lock.json'), `${JSON.stringify({
      name: 'hook-fixture',
      version,
      lockfileVersion: 3,
      packages: { '': { name: 'hook-fixture', version } },
    }, null, 2)}\n`);
  };
  git('init');
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.com');
  mkdirSync(join(cwd, 'scripts'));
  for (const script of ['install-git-hook.mjs', 'bump-version.mjs']) {
    copyFileSync(join(source, script), join(cwd, 'scripts', script));
  }
  writeVersion('1.2.3');
  git('add', '.');
  git('commit', '-m', 'Initial');
  run(process.execPath, ['scripts/install-git-hook.mjs']);
  return { cwd, env, git, run, writeVersion };
}

test('pre-commit increments and commits both package versions', () => {
  const { cwd, git } = fixture();
  writeFileSync(join(cwd, 'change.txt'), 'change\n');
  git('add', 'change.txt');
  git('commit', '-m', 'Change');
  assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, '1.2.4');
  const lock = JSON.parse(git('show', 'HEAD:package-lock.json'));
  assert.equal(lock.version, '1.2.4');
  assert.equal(lock.packages[''].version, '1.2.4');
  assert.equal(git('status', '--porcelain'), '');
});

test('pre-commit preserves an explicitly staged release version', () => {
  const { git, writeVersion } = fixture();
  writeVersion('1.3.0');
  git('add', 'package.json', 'package-lock.json');
  git('commit', '-m', 'Release');
  assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, '1.3.0');
});

test('pre-commit rejects unstaged package changes without staging them', () => {
  const { cwd, env, git } = fixture();
  writeFileSync(join(cwd, 'package.json'), '{"name":"unstaged","version":"1.2.3"}\n');
  writeFileSync(join(cwd, 'change.txt'), 'change\n');
  git('add', 'change.txt');
  const result = spawnSync('git', ['commit', '-m', 'Change'], { cwd, env, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Stage or discard changes/);
  assert.equal(git('diff', '--cached', '--name-only').trim(), 'change.txt');
  assert.equal(JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8')).name, 'unstaged');
});

test('pre-commit rejects mismatched staged package versions', () => {
  const { cwd, env, git } = fixture();
  writeFileSync(join(cwd, 'package.json'), '{"name":"hook-fixture","version":"1.3.0"}\n');
  git('add', 'package.json');
  const result = spawnSync('git', ['commit', '-m', 'Release'], { cwd, env, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /versions must match/);
  assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, '1.2.3');
});

test('hook installation refuses to overwrite an existing hook', () => {
  const { cwd, env } = fixture();
  const hook = join(cwd, '.git', 'hooks', 'pre-commit');
  writeFileSync(hook, '#!/bin/sh\nexit 1\n');
  const result = spawnSync(process.execPath, ['scripts/install-git-hook.mjs'], { cwd, env, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Not replacing existing pre-commit hook/);
  assert.equal(readFileSync(hook, 'utf8'), '#!/bin/sh\nexit 1\n');
});
