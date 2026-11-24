import type { StorybookConfig } from '@storybook/web-components-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/web-components-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    const base = process.env.STORYBOOK_BASE_PATH;
    if (!base) {
      return viteConfig;
    }

    return mergeConfig(viteConfig, { base });
  },
};

export default config;
