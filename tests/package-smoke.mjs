import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const packageJson = JSON.parse(
  readFileSync(resolve(root, 'package.json'), 'utf8')
);
const expectedFiles = [
  'COMPONENT_AUTHORING.md',
  'README.md',
  'LICENSE',
  'dist/embla.js',
  'dist/vite.js',
  'dist/index.d.ts',
  'dist/vite.d.ts',
  'dist/embla-icons.d.ts',
  'dist/jsx.d.ts',
  'dist/reset.css',
  'dist/styles/fonts.css',
  'dist/component.css',
  'dist/tokens.css',
  'dist/button.css',
  'dist/form.css',
  'dist/layout.css',
  'dist/surface.css',
  'dist/layers.css',
  'dist/color/palettes/shoelace.css',
  'dist/color/palettes/base.css',
  'dist/color/variants.css',
  'dist/color/variants/brand.css',
  'dist/color/variants/neutral.css',
  'dist/color/variants/success.css',
  'dist/color/variants/warning.css',
  'dist/color/variants/danger.css',
  'dist/color/LICENSE-SHOELACE.md',
];

for (const file of expectedFiles) {
  assert(existsSync(resolve(root, file)), `Missing package file: ${file}`);
}

assert.equal(
  existsSync(resolve(root, 'dist/fonts')),
  false,
  'Default package distribution must not contain a fonts asset directory'
);

const compatibilityFonts = readFileSync(
  resolve(root, 'dist/styles/fonts.css'),
  'utf8'
);
assert.equal(
  /@font-face|Nunito|Lora/i.test(compatibilityFonts),
  false,
  'Compatibility fonts.css must not declare or reference package fonts'
);

const shoelaceNotice = readFileSync(
  resolve(root, 'dist/color/LICENSE-SHOELACE.md'),
  'utf8'
);
assert.match(
  shoelaceNotice,
  /Web Awesome 3\.16\.0/
);
assert.match(
  shoelaceNotice,
  /Copyright \(c\) 2025 Fonticons, Inc\./
);
assert.match(
  shoelaceNotice,
  /Copyright \(c\) 2020 A Beautiful Site, LLC/
);

const tokensCss = readFileSync(resolve(root, 'dist/tokens.css'), 'utf8');
assert.match(tokensCss, /--embla-color-brand-fill-loud/);
assert.doesNotMatch(tokensCss, /--embla-color-(?:brand|neutral|success|warning|danger|info)-(?:quiet|normal|loud)-(?:fill|border|on)/);
assert.doesNotMatch(tokensCss, /--embla-color-action-(?:primary|secondary|tertiary|danger|disabled|loading)/);

for (const [subpath, entry] of Object.entries(packageJson.exports)) {
  const targets =
    typeof entry === 'string' ? [entry] : Object.values(entry);

  for (const target of targets) {
    assert(
      existsSync(resolve(root, target)),
      `Missing export target for ${subpath}: ${target}`
    );
  }
}

for (const browserDependency of ['@vitest/browser', 'playwright']) {
  assert.equal(
    packageJson.dependencies?.[browserDependency],
    undefined,
    `${browserDependency} must not be a runtime dependency`
  );
  assert.equal(
    packageJson.peerDependencies?.[browserDependency],
    undefined,
    `${browserDependency} must not be a runtime peer dependency`
  );
}

const npmExecPath = process.env.npm_execpath;
const command = npmExecPath ? process.execPath : 'npm';
const args = npmExecPath
  ? [npmExecPath, 'pack', '--dry-run', '--json', '--ignore-scripts']
  : ['pack', '--dry-run', '--json', '--ignore-scripts'];
const packed = spawnSync(command, args, {
  cwd: root,
  encoding: 'utf8',
});

assert.equal(
  packed.status,
  0,
  packed.error?.message || packed.stderr || packed.stdout || 'npm pack failed'
);
const [packageResult] = JSON.parse(packed.stdout);
const packedFiles = new Set(packageResult.files.map(({ path }) => path));

for (const file of expectedFiles) {
  assert(packedFiles.has(file), `File excluded from package: ${file}`);
}

console.log(
  `Verified ${packageResult.files.length} files in ${packageResult.filename}`
);
