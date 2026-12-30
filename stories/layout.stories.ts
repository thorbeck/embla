import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Layout',
  parameters: {
    docs: {
      description: {
        component:
          'CSS-only Grid and Stack primitives on native elements. These classes do not register custom-element behavior or create ARIA roles.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function layoutItem(label: string, tall = false): HTMLElement {
  const item = document.createElement('article');
  item.textContent = tall
    ? `${label}\n\nThis item contains more natural content to demonstrate variable-height composition.`
    : label;
  item.style.padding = 'var(--embla-space-3, 0.75rem)';
  item.style.border = 'var(--embla-border-width, 1px) solid var(--embla-color-border-decorative)';
  item.style.borderRadius = 'var(--embla-radius-md, 6px)';
  item.style.background = 'var(--embla-color-surface)';
  item.style.whiteSpace = 'pre-line';
  return item;
}

export const Grid: Story = {
  render: () => {
    const grid = document.createElement('div');
    grid.className = 'embla-grid';
    grid.style.setProperty('--embla-grid-columns', '3');
    grid.append(
      layoutItem('One'),
      layoutItem('Two'),
      document.createElement('custom-layout-child')
    );
    const custom = grid.lastElementChild as HTMLElement;
    custom.textContent = 'Custom element';
    custom.style.padding = 'var(--embla-space-3, 0.75rem)';
    custom.style.border = 'var(--embla-border-width, 1px) solid var(--embla-color-border-decorative)';
    return grid;
  },
};

export const ResponsiveGrid: Story = {
  render: () => {
    const grid = document.createElement('section');
    grid.className = 'embla-grid embla-grid-responsive';
    grid.style.setProperty('--embla-grid-min', '12rem');
    grid.style.setProperty('--embla-grid-gap', 'var(--embla-space-2, 0.5rem)');
    for (let index = 1; index <= 6; index += 1) {
      grid.append(layoutItem(`Item ${index}`));
    }
    return grid;
  },
};

export const Stack: Story = {
  render: () => {
    const stack = document.createElement('main');
    stack.className = 'embla-stack';
    stack.append(
      layoutItem('Short'),
      layoutItem('Taller item', true),
      layoutItem('Short again')
    );
    return stack;
  },
};

export const EqualStack: Story = {
  render: () => {
    const stack = document.createElement('article');
    stack.className = 'embla-stack embla-stack-equal';
    stack.style.height = '18rem';
    stack.append(
      layoutItem('Equal row'),
      layoutItem('Equal row'),
      layoutItem('Equal row')
    );
    return stack;
  },
};
