import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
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

assert.equal(
  packageJson.peerDependencies?.['@tabler/icons'],
  '>=3.55.0',
  'The Tabler icon package must remain an optional peer dependency'
);
assert.equal(
  packageJson.peerDependenciesMeta?.['@tabler/icons']?.optional,
  true,
  'The Tabler icon package must not be required for package consumers'
);
assert.equal(
  packageJson.dependencies,
  undefined,
  'Embla must not have runtime dependencies'
);

function listFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    const path = resolve(directory, entry);
    if (statSync(path).isDirectory()) files.push(...listFiles(path));
    else files.push(path);
  }
  return files;
}

for (const file of listFiles(resolve(root, 'dist'))) {
  if (!/\.(?:js|css|d\.ts)$/.test(file)) continue;
  const content = readFileSync(file, 'utf8');
  assert.equal(
    /(?:@font-face|url\(\s*['"]?https?:\/\/)/i.test(content),
    false,
    `Packed distribution must not contain external assets or remote references: ${file}`
  );
}

for (const file of expectedFiles) {
  assert(existsSync(resolve(root, file)), `Missing package file: ${file}`);
}

assert.equal(
  existsSync(resolve(root, 'dist/fonts')),
  false,
  'Default package distribution must not contain a fonts asset directory'
);

const packageDeclarations = readFileSync(
  resolve(root, 'dist/index.d.ts'),
  'utf8'
);
assert.equal(
  /EmblaIconButton|IconButtonHTMLAttributes/.test(packageDeclarations),
  false,
  'Removed EmblaIconButton compatibility API must not remain in package declarations'
);

const packageJsxDeclarations = readFileSync(
  resolve(root, 'dist/jsx.d.ts'),
  'utf8'
);
assert.equal(
  /embla-grid|embla-stack/.test(packageJsxDeclarations),
  false,
  'CSS-only layout tags must not remain in package JSX declarations'
);

const layoutStyles = readFileSync(
  resolve(root, 'dist/layout.css'),
  'utf8'
);
assert.equal(
  /^embla-(?:grid|stack)\b/m.test(layoutStyles),
  false,
  'Layout CSS must use scoped classes instead of custom layout tags'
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
