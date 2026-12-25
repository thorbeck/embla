import { defineConfig } from 'vitest/config';
import type { BrowserCommandContext } from 'vitest/node';
import '@vitest/browser/providers/playwright';

interface EmulateMediaOptions {
  colorScheme?: 'light' | 'dark' | 'no-preference';
  forcedColors?: 'active' | 'none';
  reducedMotion?: 'reduce' | 'no-preference';
}

interface MousePosition {
  x: number;
  y: number;
}

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'happy-dom',
          include: ['tests/**/*.test.ts'],
          exclude: ['tests/**/*.browser.test.ts'],
        },
      },
      {
        test: {
          name: 'browser',
          include: ['tests/**/*.browser.test.ts'],
          browser: {
            enabled: true,
            provider: 'playwright',
            headless: true,
            commands: {
              emulateMedia: async (
                context: BrowserCommandContext,
                options: EmulateMediaOptions
              ): Promise<void> => {
                await context.page.emulateMedia(options);
              },
              moveMouse: async (
                context: BrowserCommandContext,
                position: MousePosition
              ): Promise<void> => {
                await context.page.mouse.move(position.x, position.y);
              },
              mouseDown: async (
                context: BrowserCommandContext
              ): Promise<void> => {
                await context.page.mouse.down();
              },
              mouseUp: async (
                context: BrowserCommandContext
              ): Promise<void> => {
                await context.page.mouse.up();
              },
            },
            instances: [
              { browser: 'chromium' },
              { browser: 'firefox' },
              { browser: 'webkit' },
            ],
          },
        },
      },
    ],
  },
});
