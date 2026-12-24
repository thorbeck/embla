import type { Meta, StoryObj } from '@storybook/web-components';
import { embla } from '../src/embla';
import { setIconRegistry } from '../src/icons';
import { EmblaIcon } from '../src/components/icon/icon';
import { iconNames, iconRegistry } from 'virtual:embla-icons';

embla.register(EmblaIcon);
setIconRegistry(iconRegistry);

const meta: Meta<typeof EmblaIcon> = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: { type: 'select' },
      options: iconNames as unknown as string[],
      description: 'Icon name from @tabler/icons',
    },
    size: {
      control: { type: 'number' },
      description: 'Icon size in pixels',
    },
    'stroke-width': {
      control: { type: 'number', min: 1, max: 4, step: 0.5 },
      description: 'SVG stroke width',
    },
    color: {
      control: { type: 'color' },
      description: 'Icon color (uses currentColor by default)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof EmblaIcon>;

export const Home: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'home');
    icon.setAttribute('size', '24');
    return icon;
  },
};

export const Heart: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'heart');
    icon.setAttribute('size', '32');
    icon.setAttribute('color', 'red');
    return icon;
  },
};

export const FilledHeart: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'heart-filled');
    icon.setAttribute('size', '32');
    icon.setAttribute('color', 'red');
    icon.setAttribute('label', 'Favorite');
    return icon;
  },
};

export const Star: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'star');
    icon.setAttribute('size', '28');
    icon.setAttribute('color', 'gold');
    return icon;
  },
};

export const Search: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'search');
    icon.setAttribute('size', '24');
    return icon;
  },
};

export const Settings: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'settings');
    icon.setAttribute('size', '24');
    return icon;
  },
};

export const Sizes: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '1rem';
    container.style.alignItems = 'center';

    for (const size of [16, 20, 24, 32, 48, 64]) {
      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', 'home');
      icon.setAttribute('size', String(size));
      container.appendChild(icon);
    }

    return container;
  },
};

export const StrokeWidths: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '1rem';
    container.style.alignItems = 'center';

    for (const width of [1, 1.5, 2, 2.5, 3]) {
      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', 'settings');
      icon.setAttribute('size', '32');
      icon.setAttribute('stroke-width', String(width));
      container.appendChild(icon);
    }

    return container;
  },
};

export const Colors: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '1rem';

    for (const color of ['red', 'blue', 'green', 'purple', 'orange']) {
      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', 'heart');
      icon.setAttribute('size', '32');
      icon.setAttribute('color', color);
      container.appendChild(icon);
    }

    return container;
  },
};

export const Popular: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(60px, 1fr))';
    container.style.gap = '1rem';
    container.style.padding = '1rem';

    const popularIcons = ['home', 'heart', 'star', 'search', 'menu', 'check', 'plus', 'trash', 'edit', 'settings'];

    for (const name of popularIcons) {
      const wrapper = document.createElement('div');
      wrapper.style.textAlign = 'center';

      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', name);
      icon.setAttribute('size', '28');
      wrapper.appendChild(icon);

      const label = document.createElement('div');
      label.textContent = name;
      label.style.fontSize = '0.75rem';
      label.style.marginTop = '0.5rem';
      label.style.wordBreak = 'break-word';
      wrapper.appendChild(label);

      container.appendChild(wrapper);
    }

    return container;
  },
};

export const Gallery: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(80px, 1fr))';
    container.style.gap = '1.5rem';
    container.style.padding = '1.5rem';

    const displayIcons = (iconNames as readonly string[]).slice(0, 20);

    for (const name of displayIcons) {
      const wrapper = document.createElement('div');
      wrapper.style.textAlign = 'center';

      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', name);
      icon.setAttribute('size', '32');
      wrapper.appendChild(icon);

      const label = document.createElement('div');
      label.textContent = name;
      label.style.fontSize = '0.75rem';
      label.style.marginTop = '0.75rem';
      label.style.wordBreak = 'break-word';
      label.style.color = '#666';
      wrapper.appendChild(label);

      container.appendChild(wrapper);
    }

    return container;
  },
};

export const WithCustomCSS: Story = {
  render: () => {
    const container = document.createElement('div');

    const style = document.createElement('style');
    style.textContent = `
      embla-icon::part(svg) {
        filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.2));
      }
    `;
    container.appendChild(style);

    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'star');
    icon.setAttribute('size', '48');
    icon.setAttribute('color', 'gold');
    container.appendChild(icon);

    return container;
  },
};

export const MissingIcon: Story = {
  render: () => {
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'nonexistent-icon');
    icon.setAttribute('size', '24');
    return icon;
  },
};
