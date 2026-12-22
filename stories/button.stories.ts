import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { embla } from '../src/embla';
import { EmblaButton } from '../src/components/button/button';
import '../src/styles/tokens.css';
import '../src/styles/button.css';

embla.register(EmblaButton);

type ButtonArgs = {
  label: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  disabled: boolean;
  loading: boolean;
};

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  render: ({ label, variant, disabled, loading }) => {
    const element = document.createElement('embla-button');

    if (variant) {
      element.setAttribute('variant', variant);
    }

    if (disabled) {
      element.setAttribute('disabled', '');
    }

    if (loading) {
      element.setAttribute('loading', '');
    }
    element.textContent = label;

    return element;
  },
  args: {
    label: 'Click me',
    variant: 'primary',
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary', 'danger'],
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

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    label: 'Loading…',
  },
};

export const NativeForm: Story = {
  render: () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <input name="name" required aria-label="Name">
      <button class="embla-button" type="submit">Save</button>
      <button class="embla-button embla-button--secondary" type="reset">Reset</button>
    `;
    return form;
  },
};
