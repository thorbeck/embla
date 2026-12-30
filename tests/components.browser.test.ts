import { cdp, page, userEvent } from '@vitest/browser/context';
import { afterEach, describe, expect, it } from 'vitest';
import { EmblaComponent } from '../src/component';
import { embla } from '../src/embla';
import { EmblaButton } from '../src/components/button';
import { EmblaIcon } from '../src/components/icon';
import { clearIconRegistry, setIconRegistry } from '../src/icons';
import resetStyles from '../src/styles/reset.css?inline';
import tokensStyles from '../src/styles/tokens.css?inline';
import buttonStyles from '../src/styles/button.css?inline';
import formStyles from '../src/styles/form.css?inline';
import layoutStyles from '../src/styles/layout.css?inline';
import surfaceStyles from '../src/styles/surface.css?inline';

const isChromiumBrowser = (): boolean =>
  /Chrome|Chromium/.test(navigator.userAgent);

function addTestStyles(...styles: readonly string[]): void {
  for (const css of styles) {
    const style = document.createElement('style');
    style.dataset.emblaTestStyle = 'true';
    style.textContent = css;
    document.head.append(style);
  }
}

function compositeColor(value: string, background: string): readonly number[] {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D context is unavailable');

  context.fillStyle = background;
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
}

function contrastRatio(
  foreground: string,
  background: string,
  surface = 'rgb(255 255 255)'
): number {
  const backgroundRgb = compositeColor(background, surface);
  const foregroundRgb = compositeColor(
    foreground,
    `rgb(${backgroundRgb.join(' ')})`
  );
  const luminance = (channels: readonly number[]): number => {
    const linear = channels.map((channel) => {
      const srgb = channel / 255;
      return srgb <= 0.04045
        ? srgb / 12.92
        : ((srgb + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const firstLuminance = luminance(foregroundRgb);
  const secondLuminance = luminance(backgroundRgb);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

afterEach(() => {
  document.body.replaceChildren();
  clearIconRegistry();
  document.querySelectorAll('[data-embla-test-style]').forEach((style) => style.remove());
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.classList.remove(
    'wa-brand-red',
    'wa-brand-orange',
    'wa-brand-yellow',
    'wa-brand-green',
    'wa-brand-cyan',
    'wa-brand-blue',
    'wa-brand-indigo',
    'wa-brand-purple',
    'wa-brand-pink',
    'wa-brand-gray'
  );
  document.documentElement.removeAttribute('style');
  window.history.replaceState({}, '', '/');
});

describe('native browser component behavior', () => {
  it.each([false, true])(
    'sizes button and link hosts to their content with reset enabled: %s',
    (withReset) => {
      if (withReset) addTestStyles(resetStyles);
      embla.register(EmblaButton);

      const container = document.createElement('div');
      container.style.width = '500px';
      const button = document.createElement('embla-button');
      button.textContent = 'Save';
      const link = document.createElement('embla-button');
      link.setAttribute('href', '#settings');
      link.textContent = 'Settings';
      container.append(button, link);
      document.body.append(container);

      for (const host of [button, link]) {
        const control = host.shadowRoot?.querySelector('button, a');
        expect(control).not.toBeNull();
        const hostWidth = host.getBoundingClientRect().width;
        expect(hostWidth).toBeGreaterThan(0);
        expect(hostWidth).toBeLessThan(250);
        expect(control?.getBoundingClientRect().width).toBeCloseTo(hostWidth, 1);
      }

      button.style.width = '100%';
      expect(button.getBoundingClientRect().width).toBeCloseTo(500, 1);
      expect(button.shadowRoot?.querySelector('button')?.getBoundingClientRect().width)
        .toBeCloseTo(500, 1);

      link.style.setProperty('--embla-button-width', '160px');
      expect(link.getBoundingClientRect().width).toBeCloseTo(160, 1);
      expect(link.shadowRoot?.querySelector('a')?.getBoundingClientRect().width)
        .toBeCloseTo(160, 1);
    }
  );

  it('normalizes button variant and appearance independently', () => {
    embla.register(EmblaButton);

    const button = document.createElement('embla-button');
    button.setAttribute('variant', 'secondary');
    button.setAttribute('appearance', 'accent');
    button.setAttribute('size', 'invalid');
    document.body.append(button);

    const buttonControl = button.shadowRoot?.querySelector('button');
    expect(buttonControl?.dataset.variant).toBe('neutral');
    expect(buttonControl?.dataset.appearance).toBe('accent');
    expect(buttonControl?.dataset.size).toBe('m');

    button.setAttribute('variant', 'brand');
    button.setAttribute('appearance', 'invalid');
    expect(buttonControl?.dataset.variant).toBe('brand');
    expect(buttonControl?.dataset.appearance).toBe('accent');
  });

  it('inherits semantic variants and applies explicit or invalid overrides live', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    document.documentElement.setAttribute('data-theme', 'light');
    const scope = document.createElement('section');
    scope.className = 'embla-success';

    const inherited = document.createElement('embla-button');
    inherited.setAttribute('appearance', 'accent');
    inherited.textContent = 'Inherited';

    const explicit = document.createElement('embla-button');
    explicit.setAttribute('variant', 'brand');
    explicit.textContent = 'Explicit';

    const invalid = document.createElement('embla-button');
    invalid.setAttribute('variant', 'secondary');
    invalid.textContent = 'Invalid';

    scope.append(inherited, explicit, invalid);
    document.body.append(scope);

    const inheritedControl = inherited.shadowRoot?.querySelector('button');
    const explicitControl = explicit.shadowRoot?.querySelector('button');
    const invalidControl = invalid.shadowRoot?.querySelector('button');
    expect(inheritedControl?.hasAttribute('data-variant')).toBe(false);
    expect(explicitControl?.dataset.variant).toBe('brand');
    expect(invalidControl?.dataset.variant).toBe('neutral');

    scope.className = 'embla-danger';
    const inheritedStyle = getComputedStyle(inheritedControl as HTMLButtonElement);
    const explicitStyle = getComputedStyle(explicitControl as HTMLButtonElement);
    expect(inheritedStyle.backgroundColor).not.toBe(explicitStyle.backgroundColor);

    explicit.setAttribute('variant', 'success');
    expect(explicitControl?.dataset.variant).toBe('success');
    explicit.removeAttribute('variant');
    expect(explicitControl?.hasAttribute('data-variant')).toBe(false);

    invalid.removeAttribute('variant');
    expect(invalidControl?.hasAttribute('data-variant')).toBe(false);
  });

  it('uses system typography and supports document and subtree overrides', () => {
    addTestStyles(resetStyles, tokensStyles, formStyles, buttonStyles);
    embla.register(EmblaButton);

    const heading = document.createElement('h2');
    heading.textContent = 'Heading';
    const paragraph = document.createElement('p');
    paragraph.textContent = 'Body text';
    const input = document.createElement('input');
    input.className = 'embla-control';
    const shadowButton = document.createElement('embla-button');
    shadowButton.textContent = 'Shadow button';
    document.body.append(heading, paragraph, input, shadowButton);

    const paragraphFamily = getComputedStyle(paragraph).fontFamily;
    const headingFamily = getComputedStyle(heading).fontFamily;
    const inputFamily = getComputedStyle(input).fontFamily;
    const shadowControl = shadowButton.shadowRoot?.querySelector('button');
    const shadowFamily = getComputedStyle(
      shadowControl as HTMLButtonElement
    ).fontFamily;

    expect(paragraphFamily).toContain('system-ui');
    expect(headingFamily).toContain('system-ui');
    expect(inputFamily).toContain('system-ui');
    expect(shadowFamily).toContain('system-ui');
    expect(paragraphFamily).not.toContain('Nunito Sans');
    expect(headingFamily).not.toContain('Lora');

    document.documentElement.style.setProperty(
      '--embla-font-sans',
      'Verdana, sans-serif'
    );
    document.documentElement.style.setProperty(
      '--embla-font-heading',
      'Georgia, serif'
    );

    expect(getComputedStyle(paragraph).fontFamily).toContain('Verdana');
    expect(getComputedStyle(heading).fontFamily).toContain('Georgia');
    expect(getComputedStyle(input).fontFamily).toContain('Verdana');
    expect(
      getComputedStyle(shadowControl as HTMLButtonElement).fontFamily
    ).toContain('Verdana');

    const scoped = document.createElement('section');
    scoped.style.setProperty('--embla-font-sans', 'Courier New, monospace');
    scoped.style.setProperty('--embla-font-heading', 'Palatino, serif');
    scoped.style.fontFamily = 'var(--embla-font-sans)';
    const scopedParagraph = document.createElement('p');
    scopedParagraph.textContent = 'Scoped body';
    const scopedShadow = document.createElement('embla-button');
    scopedShadow.textContent = 'Scoped shadow';
    scoped.append(scopedParagraph, scopedShadow);
    document.body.append(scoped);

    expect(getComputedStyle(scopedParagraph).fontFamily).toContain('Courier New');
    const scopedControl = scopedShadow.shadowRoot?.querySelector('button');
    expect(
      getComputedStyle(scopedControl as HTMLButtonElement).fontFamily
    ).toContain('Courier New');
  });

  it('makes no local or third-party font requests with baseline styles', () => {
    addTestStyles(resetStyles, tokensStyles);

    const paragraph = document.createElement('p');
    paragraph.textContent = 'No font downloads';
    document.body.append(paragraph);

    const fontRequests = performance
      .getEntriesByType('resource')
      .map((entry) => entry.name)
      .filter((name) =>
        /(?:\.ttf|\.woff2?|Nunito|Lora|fonts\.google)/i.test(name)
      );

    expect(fontRequests).toEqual([]);
  });

  it('keeps standalone native controls and shadow components usable', () => {
    embla.register(EmblaButton);

    const nativeInput = document.createElement('input');
    nativeInput.type = 'text';
    const nativeButton = document.createElement('button');
    nativeButton.textContent = 'Native';
    const shadowButton = document.createElement('embla-button');
    shadowButton.textContent = 'Shadow';
    document.body.append(nativeInput, nativeButton, shadowButton);

    const nativeFamily = getComputedStyle(nativeButton).fontFamily;
    const shadowControl = shadowButton.shadowRoot?.querySelector('button');
    const shadowFamily = getComputedStyle(
      shadowControl as HTMLButtonElement
    ).fontFamily;

    expect(nativeFamily).not.toBe('');
    expect(shadowFamily).not.toBe('');
    expect(shadowFamily).not.toContain('Nunito Sans');
    expect(shadowFamily).not.toContain('Lora');
  });

  it('renders fixed and intrinsically responsive Grid layouts', () => {
    addTestStyles(tokensStyles, layoutStyles);

    const fixed = document.createElement('section');
    fixed.className = 'embla-grid';
    fixed.style.width = '600px';
    fixed.style.setProperty('--embla-grid-columns', '3');
    fixed.style.setProperty('--embla-grid-gap', '1rem');
    for (const tagName of ['div', 'article', 'main']) {
      fixed.append(document.createElement(tagName));
    }
    document.body.append(fixed);

    const fixedStyle = getComputedStyle(fixed);
    const fixedColumns = fixedStyle.gridTemplateColumns
      .split(' ')
      .map((value) => parseFloat(value));
    expect(fixedColumns).toHaveLength(3);
    expect(Math.max(...fixedColumns) - Math.min(...fixedColumns)).toBeLessThan(1);
    expect(fixedStyle.gap).toBe('16px');

    const responsive = document.createElement('div');
    responsive.className = 'embla-grid embla-grid-responsive';
    responsive.style.width = '500px';
    responsive.style.setProperty('--embla-grid-min', '120px');
    responsive.style.setProperty('--embla-grid-gap', '16px');
    for (let index = 0; index < 6; index += 1) {
      const item = document.createElement(index % 2 === 0 ? 'div' : 'article');
      responsive.append(item);
    }
    document.body.append(responsive);

    let responsiveColumns = getComputedStyle(responsive).gridTemplateColumns
      .split(' ')
      .filter(Boolean);
    expect(responsiveColumns.length).toBeGreaterThanOrEqual(3);

    responsive.style.width = '260px';
    responsiveColumns = getComputedStyle(responsive).gridTemplateColumns
      .split(' ')
      .filter(Boolean);
    expect(responsiveColumns).toHaveLength(2);
  });

  it('supports mixed and nested layout children with spacing overrides', () => {
    addTestStyles(tokensStyles, layoutStyles);
    document.documentElement.style.setProperty('--embla-space-4', '0.625rem');

    const grid = document.createElement('section');
    grid.className = 'embla-grid';
    grid.style.width = '400px';
    grid.style.setProperty('--embla-grid-columns', '2');
    const native = document.createElement('article');
    const custom = document.createElement('custom-layout-child');
    const nested = document.createElement('div');
    nested.className = 'embla-stack';
    nested.append(document.createElement('span'), document.createElement('strong'));
    custom.append(nested);
    grid.append(native, custom);
    document.body.append(grid);

    expect(getComputedStyle(grid).gap).toBe('10px');
    expect(grid.children).toHaveLength(2);
    expect(grid.children.item(0)).toBe(native);
    expect(grid.children.item(1)).toBe(custom);
    expect(getComputedStyle(nested).gridTemplateColumns).not.toBe('none');
    expect(getComputedStyle(nested).gap).toBe('10px');

    grid.style.setProperty('--embla-grid-gap', '24px');
    nested.style.setProperty('--embla-stack-gap', '8px');
    expect(getComputedStyle(grid).gap).toBe('24px');
    expect(getComputedStyle(nested).gap).toBe('8px');
  });

  it('keeps Stack natural by default and equal rows as an explicit opt-in', () => {
    addTestStyles(layoutStyles);

    const stack = document.createElement('main');
    stack.className = 'embla-stack';
    stack.style.width = '320px';
    const short = document.createElement('p');
    short.textContent = 'Short';
    const tall = document.createElement('article');
    tall.textContent = 'This item has variable-height natural content.';
    tall.style.minHeight = '80px';
    stack.append(short, tall);
    document.body.append(stack);

    const natural = getComputedStyle(stack);
    expect(natural.gridTemplateColumns).not.toBe('none');
    expect(natural.gap).toBe('16px');
    expect(natural.gridAutoRows).toBe('auto');

    stack.className = 'embla-stack embla-stack-equal';
    const equal = getComputedStyle(stack);
    expect(equal.gridAutoRows).toBe('1fr');
  });

  it('provides replaceable native Surface defaults and overrides', () => {
    addTestStyles(tokensStyles, surfaceStyles);

    const card = document.createElement('article');
    card.className = 'embla-surface';
    card.textContent = 'Card content';
    document.body.append(card);

    const defaults = getComputedStyle(card);
    expect(defaults.boxSizing).toBe('border-box');
    expect(defaults.padding).toBe('16px');
    expect(parseFloat(defaults.borderWidth)).toBeGreaterThanOrEqual(0.8);
    expect(parseFloat(defaults.borderWidth)).toBeLessThanOrEqual(1);
    expect(defaults.borderRadius).toBe('6px');
    expect(defaults.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(defaults.color).not.toBe(defaults.backgroundColor);
    expect(defaults.boxShadow).toBe('none');

    card.style.setProperty('--embla-surface-padding', '24px');
    card.style.setProperty('--embla-surface-border-width', '2px');
    card.style.setProperty('--embla-surface-border-radius', '12px');
    card.style.setProperty('--embla-surface-shadow', '0 4px 12px rgb(0 0 0 / 0.16)');

    const overrides = getComputedStyle(card);
    expect(overrides.padding).toBe('24px');
    expect(overrides.borderWidth).toBe('2px');
    expect(overrides.borderRadius).toBe('12px');
    expect(overrides.boxShadow).not.toBe('none');

    const panel = document.createElement('section');
    panel.className = 'embla-surface';
    panel.style.setProperty('--embla-surface-background', 'var(--embla-color-surface-subtle)');
    panel.style.setProperty('--embla-surface-border-color', 'var(--embla-color-border-interactive)');
    panel.textContent = 'Panel content';
    document.body.append(panel);

    expect(getComputedStyle(panel).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(panel).borderTopColor).not.toBe('');
  });

  it('retains literal Surface fallbacks without tokens.css', () => {
    addTestStyles(surfaceStyles);

    const surface = document.createElement('div');
    surface.className = 'embla-surface';
    surface.textContent = 'Fallback surface';
    document.body.append(surface);

    const style = getComputedStyle(surface);
    expect(style.padding).toBe('16px');
    expect(parseFloat(style.borderWidth)).toBeGreaterThanOrEqual(0.8);
    expect(parseFloat(style.borderWidth)).toBeLessThanOrEqual(1);
    expect(style.borderRadius).toBe('6px');
    expect(style.backgroundColor).toBe('rgb(255, 255, 255)');
    expect(style.color).toBe('rgb(23, 23, 23)');
  });

  it('supports explicit, system, and scoped color schemes', async () => {
    addTestStyles(resetStyles, tokensStyles);
    const probe = document.createElement('div');
    document.body.append(probe);

    document.documentElement.setAttribute('data-theme', 'light');
    probe.style.color = 'var(--embla-color-text-primary)';
    probe.style.background = 'var(--embla-color-background)';
    expect(getComputedStyle(probe).color).toBe('rgb(29, 29, 32)');
    expect(getComputedStyle(probe).backgroundColor).toBe('rgb(242, 242, 243)');

    const darkScope = document.createElement('div');
    darkScope.setAttribute('data-theme', 'dark');
    darkScope.style.color = 'var(--embla-color-text-primary)';
    darkScope.style.background = 'var(--embla-color-background)';
    probe.append(darkScope);
    expect(getComputedStyle(darkScope).color).toBe('rgb(242, 242, 243)');
    expect(getComputedStyle(darkScope).backgroundColor).toBe('rgb(16, 17, 19)');

    const lightScope = document.createElement('div');
    lightScope.setAttribute('data-theme', 'light');
    lightScope.style.color = 'var(--embla-color-text-primary)';
    lightScope.style.background = 'var(--embla-color-background)';
    darkScope.append(lightScope);
    expect(getComputedStyle(lightScope).color).toBe('rgb(29, 29, 32)');
    expect(getComputedStyle(lightScope).backgroundColor).toBe('rgb(242, 242, 243)');

    document.documentElement.removeAttribute('data-theme');
    if (isChromiumBrowser()) {
      await cdp().send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-color-scheme', value: 'dark' }],
      });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      expect(getComputedStyle(probe).color).toBe('rgb(242, 242, 243)');
      expect(getComputedStyle(probe).backgroundColor).toBe('rgb(16, 17, 19)');

      await cdp().send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-color-scheme', value: 'light' }],
      });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      expect(getComputedStyle(probe).color).toBe('rgb(29, 29, 32)');
    }
  });

  it('recomputes primitive and semantic overrides through nested Shadow DOM scopes', () => {
    addTestStyles(tokensStyles);
    const nested = document.createElement('div');
    nested.setAttribute('data-theme', 'dark');
    nested.style.setProperty('--embla-color-blue-500', 'rgb(20, 120, 180)');
    nested.style.setProperty('--embla-color-brand', 'rgb(40, 90, 140)');
    nested.style.setProperty(
      '--embla-color-brand-loud-fill',
      'rgb(30, 60, 90)'
    );
    document.body.append(nested);

    embla.register(EmblaButton);
    const semanticButton = document.createElement('embla-button');
    semanticButton.setAttribute('variant', 'brand');
    nested.append(semanticButton);

    const semanticInner = semanticButton.shadowRoot?.querySelector('button');
    expect(semanticInner).not.toBeNull();
    expect(getComputedStyle(semanticInner as HTMLButtonElement).backgroundColor).toBe(
      'rgb(30, 60, 90)'
    );

    const publicButton = document.createElement('embla-button');
    publicButton.setAttribute('variant', 'brand');
    publicButton.style.setProperty('--embla-button-background', 'rgb(40, 50, 60)');
    nested.append(publicButton);

    const publicInner = publicButton.shadowRoot?.querySelector('button');
    expect(getComputedStyle(publicInner as HTMLButtonElement).backgroundColor).toBe(
      'rgb(40, 50, 60)'
    );

    const primitiveProbe = document.createElement('div');
    primitiveProbe.style.background = 'var(--embla-color-blue-500)';
    nested.append(primitiveProbe);
    expect(getComputedStyle(primitiveProbe).backgroundColor).toBe(
      'rgb(20, 120, 180)'
    );

    const brandProbe = document.createElement('div');
    brandProbe.style.background = 'var(--embla-color-brand)';
    nested.append(brandProbe);
    expect(getComputedStyle(brandProbe).backgroundColor).toBe(
      'rgb(40, 90, 140)'
    );
  });

  it('provides nested semantic fill border and on contexts to native and shadow elements', async () => {
    addTestStyles(tokensStyles);
    embla.register(EmblaButton);
    document.documentElement.setAttribute('data-theme', 'light');

    const brand = document.createElement('section');
    brand.className = 'embla-brand';
    brand.style.background = 'var(--embla-color-fill-normal)';
    brand.style.border = '1px solid var(--embla-color-border-normal)';
    brand.style.color = 'var(--embla-color-on-normal)';

    const danger = document.createElement('div');
    danger.className = 'embla-danger';
    danger.style.background = 'var(--embla-color-fill-normal)';
    danger.style.border = '1px solid var(--embla-color-border-normal)';
    danger.style.color = 'var(--embla-color-on-normal)';
    brand.append(danger);
    document.body.append(brand);

    const brandStyle = getComputedStyle(brand);
    const dangerStyle = getComputedStyle(danger);
    expect(brandStyle.backgroundColor).not.toBe(dangerStyle.backgroundColor);
    expect(dangerStyle.borderTopColor).not.toBe('');
    expect(dangerStyle.color).not.toBe('');

    const neutralFallback = document.createElement('div');
    neutralFallback.className = 'embla-neutral';
    neutralFallback.style.background = 'var(--embla-color-fill-normal)';
    neutralFallback.style.border = '1px solid var(--embla-color-border-normal)';
    neutralFallback.style.color = 'var(--embla-color-on-normal)';
    document.body.append(neutralFallback);
    expect(getComputedStyle(neutralFallback).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)'
    );

    document.documentElement.setAttribute('data-theme', 'dark');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    expect(getComputedStyle(danger).backgroundColor).not.toBe('');

    brand.style.setProperty('--embla-color-brand-normal-fill', 'rgb(12, 34, 56)');
    brand.style.setProperty('--embla-color-brand-normal-border', 'rgb(12, 34, 56)');
    brand.style.setProperty('--embla-color-brand-normal-on', 'rgb(255, 255, 255)');
    brand.className = 'embla-brand';
    expect(getComputedStyle(brand).backgroundColor).toBe('rgb(12, 34, 56)');
    expect(getComputedStyle(brand).borderTopColor).toBe('rgb(12, 34, 56)');

    const successHost = document.createElement('embla-button');
    successHost.className = 'embla-success';
    successHost.textContent = 'Success';
    document.body.append(successHost);
    const inner = successHost.shadowRoot?.querySelector('button');
    expect(inner).not.toBeNull();
    (inner as HTMLButtonElement).style.background = 'var(--embla-color-fill-normal)';
    (inner as HTMLButtonElement).style.border = '1px solid var(--embla-color-border-normal)';
    (inner as HTMLButtonElement).style.color = 'var(--embla-color-on-normal)';
    expect(getComputedStyle(inner as HTMLButtonElement).backgroundColor).not.toBe('');
    expect(getComputedStyle(inner as HTMLButtonElement).borderTopColor).not.toBe('');
    expect(getComputedStyle(inner as HTMLButtonElement).color).not.toBe('');
  });

  it('ships a computed blue Shoelace brand instead of the old orange default', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    document.documentElement.setAttribute('data-theme', 'light');
    const native = document.createElement('button');
    native.className = 'embla-brand embla-accent';
    native.textContent = 'Save';
    document.body.append(native);

    expect(getComputedStyle(native).backgroundColor).toBe('rgb(0, 93, 147)');
    expect(getComputedStyle(native).backgroundColor).not.toBe('rgb(201, 78, 0)');
  });

  it('uses the same semantic variant colors for native and shadow buttons', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.style.setProperty(
      '--embla-color-brand-loud-fill',
      'rgb(12, 34, 56)'
    );
    const native = document.createElement('button');
    native.className = 'embla-brand embla-accent';
    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'brand');
    document.body.append(native, shadow);

    const inner = shadow.shadowRoot?.querySelector('button');
    expect(getComputedStyle(native).backgroundColor).toBe('rgb(12, 34, 56)');
    expect(getComputedStyle(inner as HTMLButtonElement).backgroundColor).toBe(
      'rgb(12, 34, 56)'
    );
  });

  it('updates native and shadow button colors when the global theme changes', async () => {
    addTestStyles(resetStyles, tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const native = document.createElement('button');
    native.className = 'embla-brand embla-accent';
    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'brand');
    document.body.append(native, shadow);

    const inner = shadow.shadowRoot?.querySelector('button') as HTMLButtonElement | null;
    expect(inner).not.toBeNull();

    document.documentElement.setAttribute('data-theme', 'light');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    const lightNative = getComputedStyle(native).backgroundColor;
    const lightShadow = getComputedStyle(inner as HTMLButtonElement).backgroundColor;

    document.documentElement.setAttribute('data-theme', 'dark');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    const darkNative = getComputedStyle(native).backgroundColor;
    const darkShadow = getComputedStyle(inner as HTMLButtonElement).backgroundColor;

    expect(lightNative).toBe(lightShadow);
    expect(darkNative).toBe(darkShadow);
  });

  it('propagates scoped palette brand overrides to native and shadow buttons', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const scope = document.createElement('section');
    scope.className = 'wa-brand-purple';
    scope.style.background = 'var(--embla-color-background)';
    scope.style.setProperty('--embla-button-transition', 'none');
    const native = document.createElement('button');
    native.className = 'embla-brand embla-accent';
    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'brand');
    scope.append(native, shadow);
    document.body.append(scope);
    const shadowControl = shadow.shadowRoot?.querySelector('button');
    expect(shadowControl).not.toBeNull();

    for (const theme of ['light', 'dark'] as const) {
      document.documentElement.setAttribute('data-theme', theme);
      const paletteProbe = document.createElement('div');
      paletteProbe.style.background =
        theme === 'light' ? 'var(--wa-color-brand-40)' : 'var(--wa-color-brand-70)';
      scope.append(paletteProbe);

      const expectedFill = getComputedStyle(paletteProbe).backgroundColor;
      const nativeStyle = getComputedStyle(native);
      const shadowStyle = getComputedStyle(shadowControl as HTMLButtonElement);
      const surface = getComputedStyle(scope).backgroundColor;
      expect(nativeStyle.backgroundColor).toBe(expectedFill);
      expect(shadowStyle.backgroundColor).toBe(expectedFill);
      expect(nativeStyle.color).toBe(shadowStyle.color);
      expect(
        contrastRatio(nativeStyle.color, nativeStyle.backgroundColor, surface)
      ).toBeGreaterThanOrEqual(4.5);
      paletteProbe.remove();
    }
  });

  it('keeps every native and shadow variant/appearance pair readable across states', async () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const variants = ['neutral', 'brand', 'success', 'warning', 'danger'] as const;
    const appearances =
      ['accent', 'filled', 'filled-outlined', 'outlined', 'plain'] as const;
    const nextFrame = () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    const normalizeColor = (
      value: string,
      surface: string = 'rgb(255, 255, 255)'
    ): string => {
      if (value === 'oklab(0 0 0 / 0)' || value === 'rgba(0, 0, 0, 0)')
        return 'rgba(0, 0, 0, 0)';
      if (/^(?:oklab|oklch|color)\(/.test(value)) {
        const [red, green, blue] = compositeColor(value, surface);
        return `rgb(${red}, ${green}, ${blue})`;
      }
      return value;
    };
    const expectSimilarColor = (
      actual: string,
      expected: string,
      label: string
    ): void => {
      const actualRgb = actual.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
      const expectedRgb = expected.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
      if (!actualRgb || !expectedRgb) {
        expect(actual, label).toBe(expected);
        return;
      }
      const difference = Math.max(
        ...[1, 2, 3].map((index) =>
          Math.abs(Number(actualRgb[index]) - Number(expectedRgb[index]))
        )
      );
      expect(difference, `${label}: ${actual} vs ${expected}`).toBeLessThanOrEqual(12);
    };
    const readColors = (
      control: HTMLElement,
      surface: string = 'rgb(255, 255, 255)'
    ) => {
      const style = getComputedStyle(control);
      return {
        background: normalizeColor(style.backgroundColor, surface),
        border: normalizeColor(style.borderTopColor, surface),
        color: normalizeColor(style.color, surface),
        outlineColor: normalizeColor(style.outlineColor, surface),
        outlineStyle: style.outlineStyle,
      };
    };
    const checkTextContrast = (
      colors: ReturnType<typeof readColors>,
      surface: string,
      label: string
    ) => {
      expect(
        contrastRatio(colors.color, colors.background, surface),
        `${label} text contrast (${colors.color} on ${colors.background})`
      ).toBeGreaterThanOrEqual(4.5);
    };
    const hover = async (control: HTMLElement, surface: string) => {
      if (!isChromiumBrowser()) {
        await userEvent.hover(control);
        await nextFrame();
        return readColors(control, surface);
      }
      const rect = control.getBoundingClientRect();
      await cdp().send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
      });
      await nextFrame();
      return readColors(control, surface);
    };
    const press = async (control: HTMLElement, surface: string) => {
      if (!isChromiumBrowser()) {
        await userEvent.click(control);
        await nextFrame();
        return readColors(control, surface);
      }
      const rect = control.getBoundingClientRect();
      const coordinates = {
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
      };
      await cdp().send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        ...coordinates,
      });
      await cdp().send('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        ...coordinates,
        button: 'left',
        clickCount: 1,
      });
      await nextFrame();
      const colors = readColors(control, surface);
      await cdp().send('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        ...coordinates,
        button: 'left',
        clickCount: 1,
      });
      return colors;
    };

    for (const theme of ['light', 'dark'] as const) {
      document.documentElement.setAttribute('data-theme', theme);

      for (const variant of variants) {
        for (const appearance of appearances) {
          const surface = document.createElement('div');
          surface.style.position = 'fixed';
          surface.style.inset = '8px auto auto 8px';
          surface.style.display = 'flex';
          surface.style.gap = '0.5rem';
          surface.style.padding = '1rem';
          surface.style.background = 'var(--embla-color-surface)';

          const native = document.createElement('button');
          native.className =
            `embla-${variant} embla-${appearance} embla-size-m`;
          native.textContent = 'Action';

          const shadow = document.createElement('embla-button');
          shadow.setAttribute('variant', variant);
          shadow.setAttribute('appearance', appearance);
          shadow.textContent = 'Action';
          surface.append(native, shadow);
          document.body.append(surface);
          await nextFrame();

          const shadowControl = shadow.shadowRoot?.querySelector('button');
          expect(shadowControl).not.toBeNull();
          const surfaceColor = getComputedStyle(surface).backgroundColor;
          const label = `${theme} ${variant}/${appearance}`;
          const nativeRest = readColors(native, surfaceColor);
          const shadowRest = readColors(shadowControl as HTMLButtonElement, surfaceColor);
          expect(nativeRest.background, `${label} rest background`)
            .toBe(shadowRest.background);
          expect(nativeRest.border, `${label} rest border`)
            .toBe(shadowRest.border);
          expect(nativeRest.color, `${label} rest foreground`)
            .toBe(shadowRest.color);
          checkTextContrast(nativeRest, surfaceColor, `${label} native rest`);
          checkTextContrast(shadowRest, surfaceColor, `${label} shadow rest`);
          if (
            appearance === 'accent' ||
            appearance === 'filled-outlined' ||
            appearance === 'outlined'
          ) {
            expect(nativeRest.border, `${label} visible border`)
              .not.toBe('rgba(0, 0, 0, 0)');
            expect(
              contrastRatio(nativeRest.border, surfaceColor),
              `${label} border contrast`
            ).toBeGreaterThanOrEqual(3);
          }

          const nativeHover = await hover(native, surfaceColor);
          const shadowHover = await hover(shadowControl as HTMLButtonElement, surfaceColor);
          expectSimilarColor(nativeHover.background, shadowHover.background, `${label} hover background`);
          expectSimilarColor(nativeHover.border, shadowHover.border, `${label} hover border`);
          expectSimilarColor(nativeHover.color, shadowHover.color, `${label} hover foreground`);
          checkTextContrast(nativeHover, surfaceColor, `${label} native hover`);
          checkTextContrast(shadowHover, surfaceColor, `${label} shadow hover`);

          const nativeActive = await press(native, surfaceColor);
          const shadowActive = await press(shadowControl as HTMLButtonElement, surfaceColor);
          expectSimilarColor(
            nativeActive.background,
            shadowActive.background,
            `${label} active background`
          );
          expectSimilarColor(nativeActive.border, shadowActive.border, `${label} active border`);
          expectSimilarColor(nativeActive.color, shadowActive.color, `${label} active foreground`);
          checkTextContrast(nativeActive, surfaceColor, `${label} native active`);
          checkTextContrast(shadowActive, surfaceColor, `${label} shadow active`);

          await userEvent.keyboard('{Tab}');
          native.focus();
          const nativeFocus = readColors(native, surfaceColor);
          const nativeFocused = native.matches(':focus');
          shadowControl?.focus();
          const shadowFocus = readColors(shadowControl as HTMLButtonElement, surfaceColor);
          const shadowFocused = shadowControl?.matches(':focus') ?? false;
          if (isChromiumBrowser()) {
            expect(nativeFocus.outlineStyle, `${label} native focus`).not.toBe('none');
            expect(shadowFocus.outlineStyle, `${label} shadow focus`).not.toBe('none');
            expect(nativeFocus.outlineColor, `${label} focus ring parity`)
              .toBe(shadowFocus.outlineColor);
            checkTextContrast(nativeFocus, surfaceColor, `${label} native focus`);
            checkTextContrast(shadowFocus, surfaceColor, `${label} shadow focus`);
            expect(
              contrastRatio(nativeFocus.outlineColor, surfaceColor),
              `${label} focus ring contrast`
            ).toBeGreaterThanOrEqual(3);
          } else {
            expect(nativeFocused, `${label} native focus state`).toBe(true);
            expect(shadowFocused, `${label} shadow focus state`).toBe(true);
          }

          surface.remove();
        }
      }
    }
  }, 30000);

  it('keeps usable button fallbacks without optional token CSS', () => {
    embla.register(EmblaButton);
    const shadow = document.createElement('embla-button');
    const native = document.createElement('button');
    native.className = 'embla-button';
    native.setAttribute('aria-busy', 'true');
    document.body.append(native, shadow);

    const inner = shadow.shadowRoot?.querySelector('button');
    expect(getComputedStyle(native).backgroundColor).not.toBe('');
    expect(getComputedStyle(inner as HTMLButtonElement).backgroundColor).not.toBe('');
  });

  it('adopts shared foundations while preserving button alias and literal fallbacks', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    document.documentElement.style.setProperty('--embla-space-2', '0.625rem');
    document.documentElement.style.setProperty('--embla-radius-md', '10px');
    document.documentElement.style.setProperty('--embla-motion-duration-fast', '75ms');

    const native = document.createElement('button');
    native.className = 'embla-button';
    const shadow = document.createElement('embla-button');
    document.body.append(native, shadow);

    const inner = shadow.shadowRoot?.querySelector('button');
    expect(getComputedStyle(native).gap).toBe('10px');
    expect(getComputedStyle(inner as HTMLButtonElement).gap).toBe('10px');
    expect(getComputedStyle(native).borderRadius).toBe('10px');
    expect(getComputedStyle(inner as HTMLButtonElement).borderRadius).toBe('10px');
    expect(getComputedStyle(native).transitionDuration).toContain('0.075s');
    expect(
      getComputedStyle(inner as HTMLButtonElement).transitionDuration
    ).toContain('0.075s');

    native.style.setProperty('--embla-button-gap', '1rem');
    native.style.setProperty('--embla-button-border-radius', '12px');
    expect(getComputedStyle(native).gap).toBe('16px');
    expect(getComputedStyle(native).borderRadius).toBe('12px');

    document.documentElement.removeAttribute('style');
  });

  it('matches native and shadow sizes and pill geometry', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    for (const size of ['xs', 's', 'm', 'l', 'xl'] as const) {
      const native = document.createElement('button');
      native.className = `embla-brand embla-accent embla-size-${size}`;
      native.textContent = 'Action';
      const shadow = document.createElement('embla-button');
      shadow.setAttribute('variant', 'brand');
      shadow.setAttribute('appearance', 'accent');
      shadow.setAttribute('size', size);
      shadow.textContent = 'Action';
      document.body.append(native, shadow);

      const inner = shadow.shadowRoot?.querySelector('button');
      expect(inner).not.toBeNull();
      expect(native.getBoundingClientRect().height).toBe(
        (inner as HTMLButtonElement).getBoundingClientRect().height
      );

      native.classList.add('embla-pill');
      shadow.setAttribute('pill', '');
      expect(getComputedStyle(native).borderRadius).toBe(
        getComputedStyle(inner as HTMLButtonElement).borderRadius
      );
      native.remove();
      shadow.remove();
    }
  });

  it('preserves inherited public button hooks for native and shadow controls', () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const scope = document.createElement('section');
    scope.style.setProperty('--embla-button-background', 'rgb(12, 34, 56)');
    scope.style.setProperty('--embla-button-border-color', 'rgb(23, 45, 67)');
    scope.style.setProperty('--embla-button-color', 'rgb(255, 255, 255)');

    const native = document.createElement('button');
    native.className = 'embla-brand embla-accent';
    const shadow = document.createElement('embla-button');
    shadow.setAttribute('variant', 'brand');
    scope.append(native, shadow);
    document.body.append(scope);

    const inner = shadow.shadowRoot?.querySelector('button');
    expect(inner).not.toBeNull();
    for (const control of [native, inner as HTMLButtonElement]) {
      const style = getComputedStyle(control);
      expect(style.backgroundColor).toBe('rgb(12, 34, 56)');
      expect(style.borderTopColor).toBe('rgb(23, 45, 67)');
      expect(style.color).toBe('rgb(255, 255, 255)');
    }
  });

  it('keeps native and shadow button geometry stable across pointer states', async () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const native = document.createElement('button');
    native.className = 'embla-button';
    native.textContent = 'Native';
    const shadow = document.createElement('embla-button');
    shadow.textContent = 'Shadow';
    document.body.append(native, shadow);

    const shadowButton = shadow.shadowRoot?.querySelector('button');
    expect(shadowButton).not.toBeNull();

    for (const button of [native, shadowButton as HTMLButtonElement]) {
      const normalRect = button.getBoundingClientRect();
      await userEvent.hover(button);
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

      const hoverRect = button.getBoundingClientRect();
      expect(getComputedStyle(button).transform).toBe('none');
      expect(hoverRect.width).toBe(normalRect.width);
      expect(hoverRect.height).toBe(normalRect.height);
      expect(hoverRect.x).toBe(normalRect.x);
      expect(hoverRect.y).toBe(normalRect.y);

      if (isChromiumBrowser()) {
        await cdp().send('Input.dispatchMouseEvent', {
          type: 'mousePressed',
          x: normalRect.x + normalRect.width / 2,
          y: normalRect.y + normalRect.height / 2,
          button: 'left',
          clickCount: 1,
        });
        await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

        const activeRect = button.getBoundingClientRect();
        expect(getComputedStyle(button).transform).toBe('none');
        expect(activeRect.width).toBe(normalRect.width);
        expect(activeRect.height).toBe(normalRect.height);
        expect(activeRect.x).toBe(normalRect.x);
        expect(activeRect.y).toBe(normalRect.y);

        await cdp().send('Input.dispatchMouseEvent', {
          type: 'mouseReleased',
          x: normalRect.x + normalRect.width / 2,
          y: normalRect.y + normalRect.height / 2,
          button: 'left',
          clickCount: 1,
        });
      }
      await userEvent.unhover(button);
    }
  });

  it('preserves contrast pairs, focus, forced colors, and reduced motion', async () => {
    addTestStyles(tokensStyles, buttonStyles);
    embla.register(EmblaButton);

    const pairs: readonly [string, string][] = [
      ['--embla-color-text-primary', '--embla-color-background'],
      ['--embla-color-text-primary', '--embla-color-surface'],
      ['--embla-color-text-secondary', '--embla-color-surface'],
      ['--embla-color-feedback-success-fg', '--embla-color-feedback-success-bg'],
      ['--embla-color-feedback-error-fg', '--embla-color-feedback-error-bg'],
      ['--embla-color-feedback-warning-fg', '--embla-color-feedback-warning-bg'],
      ['--embla-color-feedback-info-fg', '--embla-color-feedback-info-bg'],
    ];

    for (const theme of ['light', 'dark'] as const) {
      document.documentElement.setAttribute('data-theme', theme);
      for (const [foreground, background] of pairs) {
        const probe = document.createElement('div');
        probe.style.color = `var(${foreground})`;
        probe.style.background = `var(${background})`;
        document.body.append(probe);
        const style = getComputedStyle(probe);
        expect(
          contrastRatio(style.color, style.backgroundColor),
          `${foreground} on ${background} in ${theme}`
        ).toBeGreaterThanOrEqual(4.5);
        probe.remove();
      }
    }

    if (isChromiumBrowser()) {
      await cdp().send('Emulation.setEmulatedMedia', {
        features: [{ name: 'forced-colors', value: 'active' }],
      });
      await cdp().send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    }

    const button = document.createElement('button');
    button.className = 'embla-button';
    button.textContent = 'Check';
    document.body.append(button);
    await userEvent.tab();
    button.focus();
    const style = getComputedStyle(button);
    expect(style.outlineStyle).not.toBe('none');
    if (isChromiumBrowser()) {
      expect(style.transitionDuration).toBe('0s');
    }
  });

  it('registers, connects, reconnects, and renders observed attributes', () => {
    class BrowserProfileCard extends EmblaComponent {
      static get observedAttributes(): readonly string[] {
        return ['name'];
      }

      protected render(): void {
        this.shadowRoot?.replaceChildren(
          document.createTextNode(this.getAttribute('name') ?? 'Unknown')
        );
      }
    }

    embla.register(BrowserProfileCard);
    const element = document.createElement('browser-profile-card');
    element.setAttribute('name', 'Ada');
    document.body.append(element);

    expect(element.shadowRoot?.textContent).toBe('Ada');

    element.remove();
    document.body.append(element);
    element.setAttribute('name', 'Grace');

    expect(element.shadowRoot?.textContent).toBe('Grace');
  });

  it('restores relevant pre-upgrade properties and reconnect behavior', () => {
    class BrowserPreUpgradeButton extends EmblaButton {}

    const tagName = 'browser-pre-upgrade-button';
    const element = document.createElement(tagName) as EmblaButton;
    const preUpgrade = element as unknown as Record<string, unknown>;
    preUpgrade.label = 'Save';
    preUpgrade.disabled = true;
    preUpgrade.variant = 'brand';

    customElements.define(tagName, BrowserPreUpgradeButton);
    document.body.append(element);

    expect(element.shadowRoot?.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Save'
    );
    expect(element.shadowRoot?.querySelector('button')?.disabled).toBe(true);
    expect(element.shadowRoot?.querySelector('button')?.dataset.variant).toBe('brand');

    element.remove();
    document.body.append(element);
    expect(element.shadowRoot?.querySelector('button')?.dataset.variant).toBe('brand');
  });

  it('adopts shared stylesheets and assigns slotted content', () => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(':host { display: block; }');

    class BrowserSlottedCard extends EmblaComponent {
      constructor() {
        super([sheet]);
      }

      protected render(): void {
        this.shadowRoot?.replaceChildren(
          document.createElement('slot')
        );
      }
    }

    embla.register(BrowserSlottedCard);
    const element = document.createElement('browser-slotted-card');
    const content = document.createElement('strong');
    content.textContent = 'Native slot';
    element.append(content);
    document.body.append(element);

    expect(element.shadowRoot?.adoptedStyleSheets).toHaveLength(1);
    expect(element.shadowRoot?.adoptedStyleSheets[0].cssRules[0].cssText).toContain(
      ':host'
    );

    const slot = element.shadowRoot?.querySelector('slot');
    expect(slot?.assignedElements()).toEqual([content]);
  });

  it('supports keyboard focus and native button activation', async () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    element.textContent = 'Run';
    document.body.append(element);

    const button = element.shadowRoot?.querySelector('button');
    expect(button).not.toBeNull();
    button?.focus();

    expect(element.shadowRoot?.activeElement).toBe(button);

    let clickCount = 0;
    button?.addEventListener('click', () => {
      clickCount += 1;
    });

    await userEvent.keyboard('{Enter}');

    expect(clickCount).toBe(1);
  });

  it('uses native form submission, reset, validation, and cancellation', async () => {
    embla.register(EmblaButton);
    document.body.innerHTML = `
      <form>
        <input name="name" required value="">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
        <button type="button">Ordinary</button>
      </form>
    `;

    const form = document.querySelector('form') as HTMLFormElement;
    const input = form.querySelector('input') as HTMLInputElement;
    const submit = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const reset = form.querySelector('button[type="reset"]') as HTMLButtonElement;
    const ordinary = form.querySelector('button[type="button"]') as HTMLButtonElement;
    let submitCount = 0;
    let resetCount = 0;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitCount += 1;
    });
    form.addEventListener('reset', () => {
      resetCount += 1;
    });

    submit.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitCount).toBe(0);

    input.value = 'Ada';
    submit.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitCount).toBe(1);

    form.addEventListener('submit', (event) => event.preventDefault(), {
      once: true,
    });
    ordinary.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitCount).toBe(1);

    input.value = 'Grace';
    reset.focus();
    await userEvent.keyboard('{Enter}');
    expect(resetCount).toBe(1);
  });

  it('supports native labeled Fields, hints, choices, validation, and reset', async () => {
    addTestStyles(tokensStyles, formStyles);

    document.body.innerHTML = `
      <form>
        <div class="embla-field">
          <label class="embla-label" for="name">Name</label>
          <input
            id="name"
            class="embla-control"
            name="name"
            required
            aria-describedby="name-hint name-error"
          >
          <p id="name-hint" class="embla-hint">Use the name you prefer.</p>
          <p id="name-error" class="embla-error">A name is required.</p>
        </div>
        <div class="embla-field">
          <label class="embla-label" for="notes">Notes</label>
          <textarea id="notes" class="embla-control" name="notes"></textarea>
        </div>
        <div class="embla-field">
          <label class="embla-label" for="role">Role</label>
          <select id="role" class="embla-control" name="role">
            <option>Designer</option>
            <option>Developer</option>
          </select>
        </div>
        <fieldset class="embla-choice-group">
          <legend>Plan</legend>
          <div class="embla-choice-list">
            <label class="embla-choice-row">
              <input class="embla-choice" type="radio" name="plan" value="basic" checked>
              Basic
            </label>
            <label class="embla-choice-row">
              <input class="embla-choice" type="radio" name="plan" value="plus">
              Plus
            </label>
          </div>
        </fieldset>
        <label class="embla-choice-row">
          <input class="embla-choice" type="checkbox" name="updates" checked>
          Receive updates
        </label>
        <button type="submit">Save</button>
        <button type="reset">Reset</button>
      </form>
    `;

    const form = document.querySelector('form') as HTMLFormElement;
    const nameLabel = form.querySelector('label[for="name"]') as HTMLLabelElement;
    const name = form.querySelector('#name') as HTMLInputElement;
    const notes = form.querySelector('#notes') as HTMLTextAreaElement;
    const role = form.querySelector('#role') as HTMLSelectElement;
    const radio = form.querySelector('input[value="basic"]') as HTMLInputElement;
    const checkbox = form.querySelector('input[type="checkbox"]') as HTMLInputElement;
    const submit = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const reset = form.querySelector('button[type="reset"]') as HTMLButtonElement;

    await userEvent.click(nameLabel);
    expect(document.activeElement).toBe(name);
    expect(name.getAttribute('aria-describedby')).toContain('name-hint');
    expect(name.getAttribute('aria-describedby')).toContain('name-error');

    name.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(notes);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(role);

    radio.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(radio.checked).toBe(false);
    expect(form.querySelector('input[value="plus"]')?.checked).toBe(true);

    checkbox.focus();
    await userEvent.keyboard(' ');
    expect(checkbox.checked).toBe(false);

    let submitCount = 0;
    let resetCount = 0;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitCount += 1;
    });
    form.addEventListener('reset', () => {
      resetCount += 1;
    });

    submit.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitCount).toBe(0);
    expect(name.checkValidity()).toBe(false);
    expect(getComputedStyle(name).borderTopColor).not.toBe('');

    name.value = 'Ada';
    name.setAttribute('aria-invalid', 'false');
    submit.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitCount).toBe(1);

    notes.value = 'Keep this until reset';
    reset.focus();
    await userEvent.keyboard('{Enter}');
    expect(resetCount).toBe(1);
    expect(notes.value).toBe('');
  });

  it('uses form shared tokens and retains literal fallbacks', () => {
    addTestStyles(tokensStyles, formStyles);
    document.documentElement.style.setProperty('--embla-space-2', '0.625rem');
    document.documentElement.style.setProperty('--embla-radius-md', '10px');
    document.documentElement.style.setProperty('--embla-size-control-md', '3rem');

    const field = document.createElement('div');
    field.className = 'embla-field';
    const input = document.createElement('input');
    input.className = 'embla-control';
    field.append(input);
    document.body.append(field);

    const defaults = getComputedStyle(input);
    expect(defaults.minHeight).toBe('48px');
    expect(defaults.borderRadius).toBe('10px');

    input.style.setProperty('--embla-control-border-radius', '12px');
    input.style.setProperty('--embla-control-background', 'rgb(240, 240, 240)');
    expect(getComputedStyle(input).borderRadius).toBe('12px');
    expect(getComputedStyle(input).backgroundColor).toBe('rgb(240, 240, 240)');

    document.documentElement.removeAttribute('style');

    document.querySelectorAll('[data-embla-test-style]').forEach((style) => style.remove());
    addTestStyles(formStyles);

    const fallbackInput = document.createElement('input');
    fallbackInput.className = 'embla-control';
    document.body.append(fallbackInput);
    const fallback = getComputedStyle(fallbackInput);
    expect(fallback.minHeight).toBe('40px');
    expect(fallback.borderRadius).toBe('6px');
  });

  it('does not associate EmblaButton submit with an external form', async () => {
    embla.register(EmblaButton);
    const form = document.createElement('form');
    const element = document.createElement('embla-button');
    element.setAttribute('type', 'submit');
    element.textContent = 'Save';
    form.append(element);
    document.body.append(form);

    let submitCount = 0;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitCount += 1;
    });

    const button = element.shadowRoot?.querySelector('button');
    button?.focus();
    await userEvent.keyboard('{Enter}');

    expect(submitCount).toBe(0);
  });

  it('prevents disabled and loading EmblaButton activation', async () => {
    embla.register(EmblaButton);
    const disabled = document.createElement('embla-button');
    disabled.setAttribute('disabled', '');
    disabled.textContent = 'Disabled';
    const loading = document.createElement('embla-button');
    loading.setAttribute('loading', '');
    loading.textContent = 'Loading';
    document.body.append(disabled, loading);

    const disabledButton = disabled.shadowRoot?.querySelector('button');
    const loadingButton = loading.shadowRoot?.querySelector('button');

    expect(disabledButton?.disabled).toBe(true);
    expect(loadingButton?.disabled).toBe(true);

    let activationCount = 0;
    disabledButton?.addEventListener('click', () => activationCount += 1);
    loadingButton?.addEventListener('click', () => activationCount += 1);
    disabledButton?.focus();
    await userEvent.keyboard('{Enter}');
    loadingButton?.focus();
    await userEvent.keyboard('{Enter}');

    expect(activationCount).toBe(0);
  });

  it('renders native link semantics and preserves loading layout', async () => {
    embla.register(EmblaButton);
    const link = document.createElement('embla-button');
    link.setAttribute('href', '#button-link');
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
    link.setAttribute('variant', 'success');
    link.setAttribute('appearance', 'outlined');
    link.setAttribute('size', 'l');
    link.style.setProperty('--embla-button-width', '10rem');
    link.textContent = 'Open';
    document.body.append(link);

    const control = link.shadowRoot?.querySelector('a');
    expect(control?.tagName).toBe('A');
    expect(control?.getAttribute('href')).toBe('#button-link');
    expect(control?.target).toBe('_blank');
    expect(control?.rel).toBe('noopener');
    expect(control?.dataset.variant).toBe('success');
    expect(control?.dataset.appearance).toBe('outlined');
    expect(control?.dataset.size).toBe('l');

    const normalWidth = control?.getBoundingClientRect().width;
    link.setAttribute('loading', '');
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    const loadingWidth = link.shadowRoot
      ?.querySelector('a')
      ?.getBoundingClientRect().width;

    expect(loadingWidth).toBe(normalWidth);
    expect(link.shadowRoot?.querySelector('[part="spinner"]')).not.toBeNull();

    link.removeAttribute('loading');
    link.setAttribute('disabled', '');
    const disabledLink = link.shadowRoot?.querySelector('a');
    expect(disabledLink?.getAttribute('aria-disabled')).toBe('true');
    expect(disabledLink?.tabIndex).toBe(-1);

    const disabledClick = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });
    disabledLink?.dispatchEvent(disabledClick);
    expect(disabledClick.defaultPrevented).toBe(
      true
    );
  });

  it('detects genuine icon-only content and forwards live accessible names', async () => {
    embla.register(EmblaButton);
    embla.register(EmblaIcon);

    setIconRegistry({
      search: {
        viewBox: '0 0 24 24',
        nodes: [{ tag: 'path', attributes: { d: 'M5 12h14' } }],
      },
    });

    const iconOnly = document.createElement('embla-button');
    iconOnly.setAttribute('label', 'Search');
    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'search');
    icon.setAttribute('decorative', '');
    iconOnly.append(icon);

    const wrappedText = document.createElement('embla-button');
    const span = document.createElement('span');
    span.textContent = 'Save';
    wrappedText.append(span);

    document.body.append(iconOnly, wrappedText);
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

    const iconControl = iconOnly.shadowRoot?.querySelector('button');
    const wrappedControl = wrappedText.shadowRoot?.querySelector('button');
    expect(iconOnly.hasAttribute('icon-only')).toBe(true);
    expect(iconControl?.getAttribute('aria-label')).toBe('Search');
    expect(wrappedText.hasAttribute('icon-only')).toBe(false);
    expect(wrappedControl?.getAttribute('aria-label')).toBeNull();

    iconOnly.setAttribute('aria-label', 'Find records');
    iconOnly.removeAttribute('label');
    expect(iconControl?.getAttribute('aria-label')).toBe('Find records');

    iconOnly.append(document.createTextNode('with text'));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    expect(iconOnly.hasAttribute('icon-only')).toBe(false);
  });

  it('exposes computed accessible names and descriptions across shadow boundaries', async () => {
    embla.register(EmblaButton);

    const name = document.createElement('span');
    name.id = 'button-name';
    name.textContent = 'Save records';
    const description = document.createElement('span');
    description.id = 'button-description';
    description.textContent = 'Saves all current records';
    const button = document.createElement('embla-button');
    button.setAttribute('aria-labelledby', 'button-name');
    button.setAttribute('aria-describedby', 'button-description');

    document.body.append(name, description, button);

    await expect.element(
      page.getByRole('button', { name: 'Save records' })
    ).toBeVisible();
    await expect.element(
      page.getByRole('button', { name: 'Save records' })
    ).toHaveAccessibleDescription('Saves all current records');

    name.textContent = 'Update records';
    description.textContent = 'Updates all current records';
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

    await expect.element(
      page.getByRole('button', { name: 'Update records' })
    ).toHaveAccessibleDescription('Updates all current records');
  });

  it('supports labeled and decorative icons without registry-key names', () => {
    embla.register(EmblaIcon);
    setIconRegistry({
      settings: {
        viewBox: '0 0 24 24',
        nodes: [{ tag: 'path', attributes: { d: 'M4 4h16' } }],
      },
    });

    const labeled = document.createElement('embla-icon');
    labeled.setAttribute('name', 'settings');
    labeled.setAttribute('label', 'Settings');
    const decorative = document.createElement('embla-icon');
    decorative.setAttribute('name', 'settings');
    decorative.setAttribute('decorative', '');
    document.body.append(labeled, decorative);

    const labeledSvg = labeled.shadowRoot?.querySelector('svg');
    const decorativeSvg = decorative.shadowRoot?.querySelector('svg');
    expect(labeledSvg?.getAttribute('aria-label')).toBe('Settings');
    expect(labeledSvg?.getAttribute('role')).toBe('img');
    expect(decorativeSvg?.getAttribute('aria-hidden')).toBe('true');
    expect(decorativeSvg?.hasAttribute('aria-label')).toBe(false);
  });

  it('renders filled icons with their color and node-specific attributes', () => {
    embla.register(EmblaIcon);
    setIconRegistry({
      'square-filled': {
        viewBox: '0 0 24 24',
        style: 'filled',
        nodes: [
          { tag: 'path', attributes: { d: 'M2 2h20v20H2z' } },
          { tag: 'path', attributes: { d: 'M5 5h14v14H5z', fill: 'none', 'fill-rule': 'evenodd' } },
        ],
      },
    });

    const icon = document.createElement('embla-icon');
    icon.setAttribute('name', 'square-filled');
    icon.setAttribute('color', 'rgb(255, 0, 0)');
    icon.setAttribute('stroke-width', '4');
    icon.setAttribute('label', 'Square');
    document.body.append(icon);

    const svg = icon.shadowRoot?.querySelector('svg');
    const paths = svg?.querySelectorAll('path');
    const filledPath = paths?.[0];
    const customPath = paths?.[1];
    expect(svg?.getAttribute('aria-label')).toBe('Square');
    expect(filledPath?.getAttribute('fill')).toBe('currentColor');
    expect(filledPath?.getAttribute('stroke')).toBe('none');
    expect(filledPath?.hasAttribute('stroke-width')).toBe(false);
    expect(filledPath && getComputedStyle(filledPath).fill).toBe('rgb(255, 0, 0)');
    expect(filledPath?.isPointInFill(new DOMPoint(12, 12))).toBe(true);
    expect(customPath?.getAttribute('fill')).toBe('none');
    expect(customPath?.getAttribute('fill-rule')).toBe('evenodd');
  });

  it('treats false-valued button attributes as present and tracks transitions', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    document.body.append(element);
    const getButton = () =>
      element.shadowRoot?.querySelector('button');

    expect(getButton()?.disabled).toBe(false);

    element.setAttribute('disabled', 'false');
    expect(getButton()?.disabled).toBe(true);

    element.setAttribute('loading', 'false');
    expect(getButton()?.disabled).toBe(true);

    element.removeAttribute('disabled');
    expect(getButton()?.disabled).toBe(true);

    element.removeAttribute('loading');
    expect(getButton()?.disabled).toBe(false);
  });

  it('preserves persistent shadow DOM identity and focus across updates', () => {
    class BrowserPersistentEditor extends EmblaComponent {
      static get observedAttributes(): readonly string[] {
        return ['label'];
      }

      #status = 'idle';

      get status(): string {
        return this.#status;
      }

      set status(value: string) {
        this.#status = value;
        if (this.isConnected) this.render();
      }

      protected render(): void {
        if (!this.shadowRoot) return;

        let input = this.shadowRoot.querySelector('input');
        if (!input) {
          input = document.createElement('input');
          this.shadowRoot.append(input);
        }

        input.setAttribute(
          'aria-label',
          this.getAttribute('label') ?? 'Editor'
        );
        input.dataset.status = this.#status;
      }
    }

    embla.register(BrowserPersistentEditor);
    const element = document.createElement(
      'browser-persistent-editor'
    ) as HTMLElement & {
      status: string;
    };
    element.status = 'ready';
    element.setAttribute('label', 'Primary editor');
    document.body.append(element);

    const input = element.shadowRoot?.querySelector('input');
    expect(input).not.toBeNull();
    if (input) input.value = 'abcd';
    input?.focus();
    input?.setSelectionRange(1, 3);

    const originalInput = input;
    element.setAttribute('label', 'Secondary editor');
    element.status = 'saving';

    expect(element.shadowRoot?.querySelector('input')).toBe(originalInput);
    expect(originalInput?.getAttribute('aria-label')).toBe('Secondary editor');
    expect(originalInput?.dataset.status).toBe('saving');
    expect(document.activeElement?.shadowRoot?.activeElement).toBe(originalInput);
    expect(originalInput?.value).toBe('abcd');
    expect(originalInput?.selectionStart).toBe(1);
    expect(originalInput?.selectionEnd).toBe(3);

    element.setAttribute('unobserved', 'ignored');

    expect(element.shadowRoot?.querySelector('input')).toBe(originalInput);
    expect(originalInput?.value).toBe('abcd');
    expect(originalInput?.selectionStart).toBe(1);
    expect(originalInput?.selectionEnd).toBe(3);
  });
});
