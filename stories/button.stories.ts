import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { embla } from '../src/embla';
import { EmblaButton } from '../src/components/button/button';

embla.register(EmblaButton);

type ButtonArgs = {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled: boolean;
  type: 'button' | 'submit' | 'reset';
};

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  render: ({ label, variant, disabled, type }) => {
    const element = document.createElement('embla-button');

    if (variant) {
      element.setAttribute('variant', variant);
    }

    if (disabled) {
      element.setAttribute('disabled', '');
    }

    element.setAttribute('type', type);
    element.textContent = label;

    return element;
  },
  args: {
    label: 'Click me',
    variant: 'primary',
    disabled: false,
    type: 'button',
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger'],
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
  },
};

export default meta;

type Story = StoryObj<ButtonArgs>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
