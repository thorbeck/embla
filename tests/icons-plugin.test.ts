// @vitest-environment node
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { build } from 'vite';
import { emblaIconPlugin } from '../src/vite';

const directories: string[] = [];

afterEach(() => {
  for (const directory of directories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('emblaIconPlugin', () => {
  test('bundles selected and discovered outline and filled icons only', async () => {
    const root = mkdtempSync(join(tmpdir(), 'embla-icons-'));
    directories.push(root);
    writeFileSync(
      join(root, 'main.js'),
      `export { iconRegistry, iconNames } from 'virtual:embla-icons';
export const markup = '<embla-icon name="star-filled"></embla-icon>';`
    );

    const result = await build({
      configFile: false,
      root,
      logLevel: 'silent',
      plugins: [emblaIconPlugin({
        root,
        icons: ['heart', 'heart-filled', 'lock-square-rounded-filled', 'a-b-filled', 'not-an-icon-filled'],
      })],
      build: {
        write: false,
        minify: false,
        lib: { entry: join(root, 'main.js'), formats: ['es'] },
      },
    });
    const outputs = Array.isArray(result) ? result : [result];
    const chunks = outputs.flatMap((output) => 'output' in output ? output.output : []);
    const code = chunks.find((output) => output.type === 'chunk')?.code;
    if (!code) throw new Error('Vite did not produce an icon registry chunk');
    const { iconRegistry, iconNames } = await import(
      `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
    );

    expect(iconNames).toEqual(['heart', 'heart-filled', 'lock-square-rounded-filled', 'star-filled']);
    expect(iconRegistry.heart.style).toBeUndefined();
    expect(iconRegistry['heart-filled'].style).toBe('filled');
    expect(iconRegistry['star-filled'].style).toBe('filled');
    expect(iconRegistry['heart-filled'].nodes[0].attributes.d)
      .not.toBe(iconRegistry.heart.nodes[0].attributes.d);
    expect(iconRegistry['lock-square-rounded-filled'].nodes[0].attributes.fill)
      .toBe('currentColor');
    expect(iconRegistry['a-b-filled']).toBeUndefined();
    expect(iconRegistry['not-an-icon-filled']).toBeUndefined();
  });
});
