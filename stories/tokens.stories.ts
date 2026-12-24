import type { Meta, StoryObj } from '@storybook/web-components-vite';

type TokenGroup = {
  readonly title: string;
  readonly tokens: readonly string[];
};

const TOKEN_GROUPS: readonly TokenGroup[] = [
  {
    title: 'Primitive neutral',
    tokens: [
      '--embla-color-neutral-0',
      '--embla-color-neutral-50',
      '--embla-color-neutral-100',
      '--embla-color-neutral-200',
      '--embla-color-neutral-300',
      '--embla-color-neutral-400',
      '--embla-color-neutral-500',
      '--embla-color-neutral-600',
      '--embla-color-neutral-700',
      '--embla-color-neutral-800',
      '--embla-color-neutral-900',
      '--embla-color-neutral-950',
    ],
  },
  {
    title: 'Primitive blue',
    tokens: [
      '--embla-color-blue-50',
      '--embla-color-blue-100',
      '--embla-color-blue-200',
      '--embla-color-blue-300',
      '--embla-color-blue-400',
      '--embla-color-blue-500',
      '--embla-color-blue-600',
      '--embla-color-blue-700',
      '--embla-color-blue-800',
      '--embla-color-blue-900',
      '--embla-color-blue-950',
    ],
  },
  {
    title: 'Semantic foundation',
    tokens: [
      '--embla-color-brand',
      '--embla-color-background',
      '--embla-color-surface',
      '--embla-color-surface-subtle',
      '--embla-color-text-primary',
      '--embla-color-text-secondary',
      '--embla-color-text-accent',
      '--embla-color-link',
      '--embla-color-border-interactive',
      '--embla-color-border-decorative',
      '--embla-color-focus-ring',
      '--embla-color-selected-bg',
      '--embla-color-selected-fg',
      '--embla-color-disabled-bg',
      '--embla-color-disabled-fg',
      '--embla-color-feedback-success-fg',
      '--embla-color-feedback-success-bg',
      '--embla-color-feedback-error-fg',
      '--embla-color-feedback-error-bg',
      '--embla-color-feedback-warning-fg',
      '--embla-color-feedback-warning-bg',
      '--embla-color-feedback-info-fg',
      '--embla-color-feedback-info-bg',
    ],
  },
  {
    title: 'Semantic variant contexts',
    tokens: [
      '--embla-color-neutral-normal-fill',
      '--embla-color-neutral-normal-border',
      '--embla-color-neutral-normal-on',
      '--embla-color-brand-normal-fill',
      '--embla-color-brand-normal-border',
      '--embla-color-brand-normal-on',
      '--embla-color-success-loud-fill',
      '--embla-color-success-loud-border',
      '--embla-color-success-loud-on',
      '--embla-color-warning-loud-fill',
      '--embla-color-warning-loud-border',
      '--embla-color-warning-loud-on',
      '--embla-color-danger-loud-fill',
      '--embla-color-danger-loud-border',
      '--embla-color-danger-loud-on',
      '--embla-color-fill',
      '--embla-color-border',
      '--embla-color-on',
      '--embla-color-fill-hover',
      '--embla-color-border-hover',
      '--embla-color-on-hover',
      '--embla-color-fill-active',
      '--embla-color-border-active',
      '--embla-color-on-active',
    ],
  },
  {
    title: 'Semantic action',
    tokens: [
      '--embla-color-action-primary-bg-default',
      '--embla-color-action-primary-bg-hover',
      '--embla-color-action-primary-bg-active',
      '--embla-color-action-primary-fg-default',
      '--embla-color-action-primary-fg-hover',
      '--embla-color-action-primary-fg-active',
      '--embla-color-action-primary-border-default',
      '--embla-color-action-primary-border-hover',
      '--embla-color-action-primary-border-active',
      '--embla-color-action-secondary-bg-default',
      '--embla-color-action-secondary-bg-hover',
      '--embla-color-action-secondary-bg-active',
      '--embla-color-action-secondary-fg-default',
      '--embla-color-action-secondary-fg-hover',
      '--embla-color-action-secondary-fg-active',
      '--embla-color-action-secondary-border-default',
      '--embla-color-action-secondary-border-hover',
      '--embla-color-action-secondary-border-active',
      '--embla-color-action-tertiary-bg-default',
      '--embla-color-action-tertiary-bg-hover',
      '--embla-color-action-tertiary-bg-active',
      '--embla-color-action-tertiary-fg-default',
      '--embla-color-action-tertiary-fg-hover',
      '--embla-color-action-tertiary-fg-active',
      '--embla-color-action-tertiary-border-default',
      '--embla-color-action-tertiary-border-hover',
      '--embla-color-action-tertiary-border-active',
      '--embla-color-action-danger-bg-default',
      '--embla-color-action-danger-bg-hover',
      '--embla-color-action-danger-bg-active',
      '--embla-color-action-danger-fg-default',
      '--embla-color-action-danger-fg-hover',
      '--embla-color-action-danger-fg-active',
      '--embla-color-action-danger-border-default',
      '--embla-color-action-danger-border-hover',
      '--embla-color-action-danger-border-active',
      '--embla-color-action-disabled-bg',
      '--embla-color-action-disabled-fg',
      '--embla-color-action-disabled-border',
      '--embla-color-action-loading-bg',
      '--embla-color-action-loading-fg',
      '--embla-color-action-loading-border',
    ],
  },
];

const meta: Meta = {
  title: 'Foundations/Color Tokens',
  parameters: {
    docs: {
      description: {
        component:
          'Reference list of available Embla color tokens from @thorbeck/embla/tokens.css. Use the Storybook theme toolbar to inspect light and dark values.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function createTokenCard(token: string): HTMLElement {
  const card = document.createElement('article');
  card.style.display = 'grid';
  card.style.gap = '0.5rem';
  card.style.padding = '0.75rem';
  card.style.border = '1px solid var(--embla-color-border-decorative)';
  card.style.borderRadius = '8px';
  card.style.background = 'var(--embla-color-surface)';

  const swatch = document.createElement('div');
  swatch.style.height = '2rem';
  swatch.style.backgroundColor = `var(${token})`;
  swatch.style.border = '1px solid var(--embla-color-border-decorative)';
  swatch.style.borderRadius = '6px';
  card.appendChild(swatch);

  const name = document.createElement('code');
  name.textContent = token;
  name.style.fontSize = '0.75rem';
  name.style.lineHeight = '1.3';
  name.style.wordBreak = 'break-all';
  card.appendChild(name);

  const resolvedValue = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();

  const value = document.createElement('div');
  const resolvedColor = getComputedStyle(swatch).backgroundColor;
  value.textContent =
    resolvedColor !== 'rgba(0, 0, 0, 0)'
      ? `${resolvedColor} (${resolvedValue})`
      : resolvedValue || '(not resolved)';
  value.style.fontSize = '0.75rem';
  value.style.opacity = '0.85';
  value.style.color = 'var(--embla-color-text-secondary)';
  card.appendChild(value);

  return card;
}

function createGroupSection(group: TokenGroup): HTMLElement {
  const section = document.createElement('section');
  section.style.display = 'grid';
  section.style.gap = '0.75rem';

  const heading = document.createElement('h3');
  heading.textContent = group.title;
  heading.style.margin = '0';
  heading.style.fontSize = '1rem';
  heading.style.color = 'var(--embla-color-text-primary)';
  section.appendChild(heading);

  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gap = '0.75rem';
  grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(210px, 1fr))';

  for (const token of group.tokens) {
    grid.appendChild(createTokenCard(token));
  }

  section.appendChild(grid);
  return section;
}

export const Reference: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gap = '1.5rem';
    container.style.padding = '1rem';
    container.style.background = 'var(--embla-color-background)';
    container.style.color = 'var(--embla-color-text-primary)';

    const intro = document.createElement('p');
    intro.textContent =
      'Import @thorbeck/embla/tokens.css, then override any --embla-color-* token in your app theme.';
    intro.style.margin = '0';
    container.appendChild(intro);

    for (const group of TOKEN_GROUPS) {
      container.appendChild(createGroupSection(group));
    }

    return container;
  },
};

export const SemanticContexts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Utility classes establish fill/border/on context without directly painting arbitrary elements. Explicit nested classes override inherited context.',
      },
    },
  },
  render: () => {
    const container = document.createElement('section');
    container.style.display = 'grid';
    container.style.gap = '0.75rem';
    container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(180px, 1fr))';
    container.style.padding = '1rem';

    for (const variant of ['neutral', 'brand', 'success', 'warning', 'danger']) {
      const card = document.createElement('div');
      card.className = `embla-${variant}`;
      card.style.padding = '1rem';
      card.style.background = 'var(--embla-color-fill-normal)';
      card.style.border = '1px solid var(--embla-color-border-normal)';
      card.style.color = 'var(--embla-color-on-normal)';
      card.style.borderRadius = 'var(--embla-radius-md, 6px)';
      card.textContent = `${variant} context`;
      container.appendChild(card);
    }

    const nested = document.createElement('div');
    nested.className = 'embla-brand';
    nested.style.padding = '1rem';
    nested.style.background = 'var(--embla-color-fill-normal)';
    nested.style.color = 'var(--embla-color-on-normal)';

    const override = document.createElement('div');
    override.className = 'embla-danger';
    override.style.padding = '0.5rem';
    override.style.background = 'var(--embla-color-fill-normal)';
    override.style.border = '1px solid var(--embla-color-border-normal)';
    override.style.color = 'var(--embla-color-on-normal)';
    override.textContent = 'Nested danger override';
    nested.appendChild(override);
    container.appendChild(nested);

    return container;
  },
};

export const ConsumerBrandOverride: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A minimal consumer theme demonstrates a scoped Embla brand and semantic override.',
      },
    },
  },
  render: () => {
    const container = document.createElement('section');
    container.className = 'wa-brand-purple';
    container.style.display = 'grid';
    container.style.gap = 'var(--embla-space-3, 0.75rem)';
    container.style.padding = 'var(--embla-space-4, 1rem)';
    container.style.background = 'var(--embla-color-surface)';
    container.style.color = 'var(--embla-color-text-primary)';

    const heading = document.createElement('h3');
    heading.textContent = 'WA brand-hue override';
    heading.style.margin = '0';
    container.appendChild(heading);

    const native = document.createElement('button');
    native.className = 'embla-button embla-button--brand';
    native.textContent = 'Purple brand';
    container.appendChild(native);

    const scoped = document.createElement('div');
    scoped.style.setProperty('--embla-color-action-primary-bg-default', 'rgb(120, 42, 194)');
    scoped.style.setProperty('--embla-color-action-primary-fg-default', '#ffffff');
    scoped.style.padding = 'var(--embla-space-3, 0.75rem)';
    scoped.style.border = '1px solid var(--embla-color-border-decorative)';
    scoped.style.borderRadius = 'var(--embla-radius-md, 6px)';

    const label = document.createElement('code');
    label.textContent = '--embla-color-action-primary-bg-default: rgb(120, 42, 194)';
    scoped.appendChild(label);
    container.appendChild(scoped);

    return container;
  },
};

export const Typography: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The shipped default uses system fonts. This story also demonstrates a scoped consumer font override.',
      },
    },
  },
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gap = 'var(--embla-space-4, 1rem)';
    container.style.padding = 'var(--embla-space-4, 1rem)';

    const defaultSection = document.createElement('section');
    const defaultHeading = document.createElement('h2');
    defaultHeading.textContent = 'System typography';
    defaultHeading.style.margin = '0';
    const defaultBody = document.createElement('p');
    defaultBody.textContent = 'Body text uses the document system sans-serif font.';
    defaultSection.append(defaultHeading, defaultBody);
    container.append(defaultSection);

    const scoped = document.createElement('section');
    scoped.style.setProperty('--embla-font-sans', 'Georgia, serif');
    scoped.style.setProperty('--embla-font-heading', 'Courier New, monospace');
    const scopedHeading = document.createElement('h3');
    scopedHeading.textContent = 'Scoped consumer typography';
    const scopedBody = document.createElement('p');
    scopedBody.textContent =
      'This subtree overrides Embla font hooks without loading a package font.';
    scoped.append(scopedHeading, scopedBody);
    container.append(scoped);

    return container;
  },
};

export const Foundations: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Representative shared non-color foundations. Override these variables in an app theme or through the containing element.',
      },
    },
  },
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gap = 'var(--embla-space-4, 1rem)';
    container.style.padding = 'var(--embla-space-4, 1rem)';
    container.style.background = 'var(--embla-color-background)';
    container.style.color = 'var(--embla-color-text-primary)';

    const intro = document.createElement('p');
    intro.textContent =
      'Values use rem, px, ms, or CSS shadow strings. Override a foundation at :root or in a scoped ancestor.';
    intro.style.margin = '0';
    container.appendChild(intro);

    const foundationGroups: readonly [string, readonly string[]][] = [
      [
        'Spacing',
        [
          '--embla-space-1',
          '--embla-space-2',
          '--embla-space-3',
          '--embla-space-4',
          '--embla-space-5',
          '--embla-space-6',
        ],
      ],
      [
        'Sizing',
        [
          '--embla-size-control-sm',
          '--embla-size-control-md',
          '--embla-size-control-lg',
        ],
      ],
      [
        'Typography',
        [
          '--embla-text-size-xs',
          '--embla-text-size-sm',
          '--embla-text-size-md',
          '--embla-text-line-height-tight',
          '--embla-text-line-height-normal',
          '--embla-text-weight-medium',
        ],
      ],
      [
        'Borders, radii, and elevation',
        [
          '--embla-border-width',
          '--embla-radius-sm',
          '--embla-radius-md',
          '--embla-radius-lg',
          '--embla-shadow-sm',
          '--embla-shadow-md',
        ],
      ],
      [
        'Motion and focus',
        [
          '--embla-motion-duration-fast',
          '--embla-motion-duration-base',
          '--embla-focus-ring-width',
          '--embla-focus-ring-offset',
        ],
      ],
    ];

    for (const [title, tokens] of foundationGroups) {
      const section = document.createElement('section');
      section.style.display = 'grid';
      section.style.gap = 'var(--embla-space-3, 0.75rem)';

      const heading = document.createElement('h3');
      heading.textContent = title;
      heading.style.margin = '0';
      section.appendChild(heading);

      const grid = document.createElement('div');
      grid.style.display = 'grid';
      grid.style.gap = 'var(--embla-space-3, 0.75rem)';
      grid.style.gridTemplateColumns =
        'repeat(auto-fit, minmax(210px, 1fr))';

      for (const token of tokens) {
        const card = document.createElement('article');
        card.style.padding = 'var(--embla-space-3, 0.75rem)';
        card.style.border =
          'var(--embla-border-width, 1px) solid var(--embla-color-border-decorative)';
        card.style.borderRadius = 'var(--embla-radius-md, 6px)';
        card.style.background = 'var(--embla-color-surface)';
        card.style.boxShadow = `var(${token}, none)`;

        const name = document.createElement('code');
        name.textContent = token;
        name.style.display = 'block';
        name.style.wordBreak = 'break-all';
        card.appendChild(name);

        const value = document.createElement('div');
        value.textContent =
          getComputedStyle(document.documentElement)
            .getPropertyValue(token)
            .trim() || '(not resolved)';
        value.style.marginTop = 'var(--embla-space-2, 0.5rem)';
        value.style.fontSize = 'var(--embla-text-size-xs, 0.75rem)';
        card.appendChild(value);

        grid.appendChild(card);
      }

      section.appendChild(grid);
      container.appendChild(section);
    }

    return container;
  },
};
