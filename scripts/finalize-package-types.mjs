import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = resolve(root, 'dist');
mkdirSync(dist, { recursive: true });

copyFileSync(resolve(root, 'src/jsx.d.ts'), resolve(dist, 'jsx.d.ts'));
copyFileSync(resolve(root, 'src/embla-icons.d.ts'), resolve(dist, 'embla-icons.d.ts'));
copyFileSync(resolve(root, 'src/styles/reset.css'), resolve(dist, 'reset.css'));
copyFileSync(resolve(root, 'src/styles/component.css'), resolve(dist, 'component.css'));

const indexPath = resolve(dist, 'index.d.ts');
let indexContent = readFileSync(indexPath, 'utf8');
if (!indexContent.startsWith('/// <reference path="./jsx.d.ts" />')) {
  indexContent = `/// <reference path="./jsx.d.ts" />\n\n${indexContent}`;
  writeFileSync(indexPath, indexContent);
}

writeFileSync(
  resolve(dist, 'vite.d.ts'),
  `/// <reference path="./embla-icons.d.ts" />

import type { Plugin } from 'vite';

export interface EmblaIconPluginOptions {
  icons?: readonly string[];
  root?: string;
  include?: readonly string[];
}

export declare function emblaIconPlugin(
  options?: EmblaIconPluginOptions
): Plugin;
`
);
