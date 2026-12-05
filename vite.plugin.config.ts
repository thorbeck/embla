import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/vite.ts'),
      name: 'EmblaIconPlugin',
      fileName: 'vite',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vite', /^node:/],
    },
    outDir: 'dist',
    emptyOutDir: false,
  },
  plugins: [
    dts({
      include: ['src/vite.ts'],
      outDir: 'dist',
      rollupTypes: true,
    }),
  ],
});
