import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.env.CI) {
  const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

  if (existsSync(resolve(root, '.git'))) {
    const hook = resolve(root, execFileSync('git', ['rev-parse', '--git-path', 'hooks/pre-commit'], {
      cwd: root,
      encoding: 'utf8',
    }).trim());
    const contents = '#!/bin/sh\n# Embla version bump\nnode scripts/bump-version.mjs\n';

    if (existsSync(hook)) {
      if (readFileSync(hook, 'utf8') !== contents) {
        throw new Error(`Not replacing existing pre-commit hook: ${hook}`);
      }
    } else {
      writeFileSync(hook, contents, { flag: 'wx', mode: 0o755 });
      console.log(`Installed pre-commit hook: ${hook}`);
    }
  }
}
