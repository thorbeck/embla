import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import {
  copyFileSync,
  cpSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'fs';
import { emblaIconPlugin } from './src/vite';

export default defineConfig({
  // embla.register() derives tag names from ctor.name, so names survive minification
  esbuild: {
    keepNames: true,
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'Embla',
      fileName: 'embla',
      formats: ['es'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
  plugins: [
    emblaIconPlugin({
      icons: ['home', 'heart', 'star', 'search', 'menu', 'settings'],
    }),
    dts({
      include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.d.ts'],
      outDir: 'dist',
      staticImport: true,
      insertTypesEntry: true,
      rollupTypes: true,
      afterBuild: () => {
        mkdirSync('dist', { recursive: true });
        copyFileSync('src/jsx.d.ts', 'dist/jsx.d.ts');
        copyFileSync('src/styles/reset.css', 'dist/reset.css');
        copyFileSync('src/styles/component.css', 'dist/component.css');
        copyFileSync('src/styles/tokens.css', 'dist/tokens.css');
        copyFileSync('src/styles/button.css', 'dist/button.css');
        copyFileSync('src/styles/form.css', 'dist/form.css');
        copyFileSync('src/styles/layout.css', 'dist/layout.css');
        copyFileSync('src/styles/surface.css', 'dist/surface.css');
        copyFileSync('src/styles/layers.css', 'dist/layers.css');
        cpSync('src/styles/color', 'dist/color', { recursive: true });
        mkdirSync('dist/styles', { recursive: true });
        mkdirSync('dist/fonts', { recursive: true });
        copyFileSync('src/styles/fonts.css', 'dist/styles/fonts.css');
        cpSync('src/fonts', 'dist/fonts', { recursive: true });

        const indexPath = 'dist/index.d.ts';
        const indexContent = readFileSync(indexPath, 'utf-8');
        const updatedContent = `/// <reference path="./jsx.d.ts" />\n\n${indexContent}`;
        writeFileSync(indexPath, updatedContent, 'utf-8');
      },
    }),
  ],
});
