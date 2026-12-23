import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { embla } from '../src/embla';
import { EmblaButton } from '../src/components/button/button';
import { EmblaIconButton } from '../src/components/icon-button/icon-button';
import { setIconRegistry } from '../src/icons';
import { iconRegistry } from 'virtual:embla-icons';
import '../src/styles/tokens.css';
import '../src/styles/button.css';
import buttonProofSource from '../proofs/Proofs/Button.lean?raw';

embla.register(EmblaButton);
embla.register(EmblaIconButton);
setIconRegistry(iconRegistry);

type ButtonArgs = {
  label: string;
  variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  appearance?: 'accent' | 'filled' | 'filled-outlined' | 'outlined' | 'plain';
  size?: 'xs' | 's' | 'm' | 'l' | 'xl';
  pill: boolean;
  disabled: boolean;
  loading: boolean;
};

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  render: ({ label, variant, appearance, size, pill, disabled, loading }) => {
    const element = document.createElement('embla-button');

    if (variant) {
      element.setAttribute('variant', variant);
    }
    if (appearance) element.setAttribute('appearance', appearance);
    if (size) element.setAttribute('size', size);
    if (pill) element.setAttribute('pill', '');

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
    variant: 'brand',
    appearance: 'accent',
    size: 'm',
    pill: false,
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['neutral', 'brand', 'success', 'warning', 'danger'],
    },
    appearance: {
      control: { type: 'select' },
      options: ['accent', 'filled', 'filled-outlined', 'outlined', 'plain'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 's', 'm', 'l', 'xl'],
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

export const IconButton: Story = {
  render: () => {
    const element = document.createElement('embla-icon-button');
    element.setAttribute('name', 'home');
    element.setAttribute('variant', 'brand');
    element.setAttribute('label', 'Go home');
    return element;
  },
};

export const VariantAppearanceMatrix: Story = {
  render: () => {
    const section = document.createElement('div');
    section.style.display = 'grid';
    section.style.gap = '0.75rem';

    const variants = ['neutral', 'brand', 'success', 'warning', 'danger'] as const;
    const appearances =
      ['accent', 'filled-outlined', 'filled', 'outlined', 'plain'] as const;

    for (const variant of variants) {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.gap = '0.5rem';

      for (const appearance of appearances) {
        const button = document.createElement('embla-button');
        button.setAttribute('variant', variant);
        button.setAttribute('appearance', appearance);
        button.textContent = `${variant} ${appearance}`;
        row.append(button);
      }
      section.append(row);
    }
    return section;
  },
};

export const SizesPillAndDecorations: Story = {
  render: () => {
    const section = document.createElement('div');
    section.style.display = 'flex';
    section.style.flexWrap = 'wrap';
    section.style.alignItems = 'center';
    section.style.gap = '0.5rem';

    for (const size of ['xs', 's', 'm', 'l', 'xl'] as const) {
      const button = document.createElement('embla-button');
      button.setAttribute('variant', 'brand');
      button.setAttribute('size', size);
      button.setAttribute('with-caret', '');
      button.textContent = size;
      section.append(button);
    }

    const pill = document.createElement('embla-button');
    pill.setAttribute('variant', 'success');
    pill.setAttribute('pill', '');
    pill.textContent = 'Pill';
    section.append(pill);

    return section;
  },
};

export const LinkAndLoading: Story = {
  render: () => {
    const section = document.createElement('div');
    section.style.display = 'flex';
    section.style.gap = '0.5rem';

    const link = document.createElement('embla-button');
    link.setAttribute('href', 'https://example.com');
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
    link.textContent = 'Visit example';
    section.append(link);

    const loading = document.createElement('embla-button');
    loading.setAttribute('loading', '');
    loading.textContent = 'Loading';
    section.append(loading);

    const disabled = document.createElement('embla-button');
    disabled.setAttribute('disabled', '');
    disabled.textContent = 'Disabled';
    section.append(disabled);

    return section;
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

export const FormalProof: Story = {
  render: () => {
    const container = document.createElement('section');

    const button = document.createElement('embla-button');
    button.textContent = 'Enabled only when neither attribute is present';

    const status = document.createElement('p');
    status.textContent =
      'Proof status: verified by Lake in the independent pull-request proof job.';

    const source = document.createElement('pre');
    source.textContent = buttonProofSource;

    container.append(button, status, source);
    return container;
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

export const NativeAndShadow: Story = {
  render: () => {
    const section = document.createElement('section');
    section.style.display = 'grid';
    section.style.gap = '1rem';

    const native = document.createElement('button');
    native.className = 'embla-button embla-button--secondary';
    native.type = 'button';
    native.textContent = 'Native button';

    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'secondary');
    shadow.textContent = 'Shadow button';

    section.append(native, shadow);
    return section;
  },
};

export const ScopedTheme: Story = {
  render: () => {
    const darkPage = document.createElement('section');
    darkPage.setAttribute('data-theme', 'dark');
    darkPage.style.padding = '1rem';
    darkPage.style.background = 'var(--embla-color-background)';
    darkPage.style.color = 'var(--embla-color-text-primary)';

    const lightScope = document.createElement('div');
    lightScope.setAttribute('data-theme', 'light');
    lightScope.style.marginTop = '1rem';
    lightScope.style.padding = '1rem';
    lightScope.style.background = 'var(--embla-color-surface)';
    lightScope.style.color = 'var(--embla-color-text-primary)';

    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'secondary');
    shadow.textContent = 'Scoped shadow button';
    lightScope.append(shadow);

    darkPage.append(document.createTextNode('Dark page'), lightScope);
    return darkPage;
  },
};
