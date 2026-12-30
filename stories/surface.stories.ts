import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Surfaces',
  parameters: {
    docs: {
      description: {
        component:
          'CSS-only Surface containment for native semantic elements. The class adds no semantics or runtime behavior.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const CardAndPanel: Story = {
  render: () => {
    const content = document.createElement('div');
    content.className = 'embla-stack';
    content.style.setProperty('--embla-stack-gap', 'var(--embla-space-4, 1rem)');

    const card = document.createElement('article');
    card.className = 'embla-surface';
    card.style.setProperty(
      '--embla-surface-shadow',
      'var(--embla-shadow-md, 0 4px 12px rgb(0 0 0 / 0.16))'
    );
    card.innerHTML =
      '<h2>Simple card</h2><p>Ordinary article content with an optional elevation override.</p>';

    const panel = document.createElement('section');
    panel.className = 'embla-surface';
    panel.innerHTML =
      '<h2>Simple panel</h2><p>Ordinary section content composed beside no fixed regions or widgets.</p>';

    content.append(card, panel);
    return content;
  },
};
