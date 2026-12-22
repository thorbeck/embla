import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const proofsDir = path.resolve('proofs');

async function leanFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '.lake') continue;
      files.push(...await leanFiles(entryPath));
    } else if (entry.name.endsWith('.lean')) {
      files.push(entryPath);
    }
  }

  return files;
}

const prohibitedPatterns = [
  /\bsorry\b/,
  /^\s*axiom\b/m,
  /^\s*opaque\b/m,
  /^\s*admit\b/m,
  /\bimplemented_by\b/,
];

const violations = [];
for (const file of await leanFiles(proofsDir)) {
  const source = await readFile(file, 'utf8');
  for (const pattern of prohibitedPatterns) {
    if (pattern.test(source)) {
      violations.push(`${path.relative(process.cwd(), file)}: ${pattern}`);
    }
  }
}

if (violations.length > 0) {
  console.error('Unproved proof declarations found:');
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

const lake = spawnSync('lake', ['build'], {
  cwd: proofsDir,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (lake.error) {
  console.error(`Unable to run Lake: ${lake.error.message}`);
  process.exit(1);
}

process.exit(lake.status ?? 1);
