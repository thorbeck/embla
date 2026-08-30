import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'fs';

export default defineConfig({
  // embla.register() derives tag names from ctor.name, so names must survive minification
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
    rollupOptions: {
      // Externalize deps that shouldn't be bundled
      external: [],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
  plugins: [
    dts({
      include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.d.ts'],
      outDir: 'dist',
      staticImport: true,
      insertTypesEntry: true,
      rollupTypes: true,
      afterBuild: () => {
        // Copy jsx.d.ts to dist manually since global declarations don't roll up
        mkdirSync('dist', { recursive: true });
        copyFileSync('src/jsx.d.ts', 'dist/jsx.d.ts');
        
        // Copy CSS files to dist for distribution
        copyFileSync('src/styles/reset.css', 'dist/reset.css');
        copyFileSync('src/styles/component.css', 'dist/component.css');
        
        // Add reference to jsx.d.ts in index.d.ts
        const indexPath = 'dist/index.d.ts';
        const indexContent = readFileSync(indexPath, 'utf-8');
        const updatedContent = `/// <reference path="./jsx.d.ts" />\n\n${indexContent}`;
        writeFileSync(indexPath, updatedContent, 'utf-8');
      },
    }),
  ],
});
