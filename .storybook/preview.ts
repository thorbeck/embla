import type { Preview } from '@storybook/web-components-vite';
import '../src/styles/fonts.css';
import '../src/styles/reset.css';
import '../src/styles/tokens.css';
import '../src/styles/layout.css';
import '../src/styles/surface.css';
import '../src/styles/form.css';

type ThemeOption = 'system' | 'light' | 'dark';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      defaultValue: 'system',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'system', title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  decorators: [
    (story, context) => {
      const selectedTheme = context.globals.theme as ThemeOption;
      const { documentElement } = document;

      if (selectedTheme === 'system') {
        documentElement.removeAttribute('data-theme');
        documentElement.style.removeProperty('color-scheme');
      } else {
        documentElement.setAttribute('data-theme', selectedTheme);
        documentElement.style.colorScheme = selectedTheme;
      }

      return story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
