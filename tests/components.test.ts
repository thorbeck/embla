import { afterEach, describe, expect, it } from 'vitest';
import { EmblaComponent } from '../src/component';
import { embla } from '../src/embla';
import { h } from '../src/jsx-factory';
import { EmblaButton } from '../src/components/button';
import { EmblaLink } from '../src/router/link';
import { EmblaRoute } from '../src/router/route';
import { EmblaRouter } from '../src/router/router';
import { EmblaIcon } from '../src/components/icon/icon';
import { EmblaIconButton } from '../src/components/icon-button';
import { clearIconRegistry, setIconRegistry } from '../src/icons';

afterEach(() => {
  document.body.replaceChildren();
  window.history.replaceState({}, '', '/');
  clearIconRegistry();
});

describe('EmblaComponent', () => {
  it('renders on connection and for observed attribute changes', () => {
    class TestProfileCard extends EmblaComponent {
      static get observedAttributes() {
        return ['name'];
      }

      protected render(): void {
        this.shadowRoot?.replaceChildren(
          document.createTextNode(this.getAttribute('name') ?? 'Unknown')
        );
      }
    }

    embla.register(TestProfileCard);
    const element = document.createElement('test-profile-card');
    document.body.append(element);

    expect(element.shadowRoot?.textContent).toBe('Unknown');

    element.setAttribute('name', 'Ada');
    expect(element.shadowRoot?.textContent).toBe('Ada');
  });

  it('uses the supplied shared stylesheets', () => {
    class TestStyledCard extends EmblaComponent {
      constructor() {
        const sheet = new CSSStyleSheet();
        super([sheet]);
      }

      protected render(): void {}
    }

    embla.register(TestStyledCard);
    const element = document.createElement('test-styled-card');
    document.body.append(element);

    expect(element.shadowRoot?.adoptedStyleSheets).toHaveLength(1);
  });
});

describe('shipped components', () => {
  it('exposes the built-in button for part-based styling', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    document.body.append(element);

    expect(element.shadowRoot?.querySelector('button')?.getAttribute('part')).toBe(
      'button'
    );
  });

  it.each([
    { disabled: false, loading: false, expected: false },
    { disabled: true, loading: false, expected: true },
    { disabled: false, loading: true, expected: true },
    { disabled: true, loading: true, expected: true },
  ])(
    'matches the button state model for disabled=$disabled loading=$loading',
    ({ disabled, loading, expected }) => {
      embla.register(EmblaButton);
      const element = document.createElement('embla-button');
      if (disabled) element.setAttribute('disabled', '');
      if (loading) element.setAttribute('loading', '');
      document.body.append(element);

      expect(element.shadowRoot?.querySelector('button')?.disabled).toBe(expected);
    }
  );

  it('uses HTML attribute presence, including false-valued attributes', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    document.body.append(element);
    const getButton = () =>
      element.shadowRoot?.querySelector('button');

    expect(getButton()?.disabled).toBe(false);

    element.setAttribute('disabled', 'false');
    expect(getButton()?.disabled).toBe(true);

    element.removeAttribute('disabled');
    element.setAttribute('loading', 'false');
    expect(getButton()?.disabled).toBe(true);

    element.removeAttribute('loading');
    expect(getButton()?.disabled).toBe(false);
  });

  it('disables the rendered button when loading is present', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    element.setAttribute('loading', '');
    document.body.append(element);

    expect(element.shadowRoot?.querySelector('button')?.disabled).toBe(true);
  });

  it('keeps EmblaButton from becoming a form-associated submit control', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    element.setAttribute('type', 'submit');
    document.body.append(element);

    expect(element.shadowRoot?.querySelector('button')?.type).toBe('button');
  });

  it('renders EmblaButton as a native link and exposes its visual API', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button');
    element.setAttribute('variant', 'success');
    element.setAttribute('appearance', 'outlined');
    element.setAttribute('size', 'l');
    element.setAttribute('pill', '');
    element.setAttribute('with-caret', '');
    element.setAttribute('href', '/docs');
    element.setAttribute('target', '_blank');
    element.setAttribute('rel', 'noopener');
    element.setAttribute('download', 'guide.pdf');
    element.textContent = 'Open';
    document.body.append(element);

    const link = element.shadowRoot?.querySelector('a');
    expect(link?.href).toContain('/docs');
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toBe('noopener');
    expect(link?.download).toBe('guide.pdf');
    expect(link?.dataset.variant).toBe('success');
    expect(link?.dataset.appearance).toBe('outlined');
    expect(link?.dataset.size).toBe('l');
    expect(element.shadowRoot?.querySelector('[part="caret"]')).not.toBeNull();
  });

  it('tracks live button properties and suppresses loading activation', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button') as EmblaButton;
    document.body.append(element);

    element.variant = 'warning';
    element.appearance = 'plain';
    element.size = 'xs';
    element.pill = true;
    element.loading = true;

    const control = element.shadowRoot?.querySelector('button');
    expect(control?.dataset.variant).toBe('warning');
    expect(control?.dataset.appearance).toBe('plain');
    expect(control?.dataset.size).toBe('xs');
    expect(control?.disabled).toBe(true);
    expect(control?.getAttribute('aria-busy')).toBe('true');
    expect(element.shadowRoot?.querySelector('[part="spinner"]')).not.toBeNull();

    element.loading = false;
    element.pill = false;
    expect(element.shadowRoot?.querySelector('button')?.disabled).toBe(false);
    expect(element.shadowRoot?.querySelector('[part="spinner"]')).toBeNull();
  });

  it('distinguishes missing, explicit, and invalid button variants', () => {
    embla.register(EmblaButton);
    const element = document.createElement('embla-button') as EmblaButton;
    document.body.append(element);

    expect(element.variant).toBeNull();
    expect(element.shadowRoot?.querySelector('button')?.hasAttribute('data-variant'))
      .toBe(false);

    element.variant = 'brand';
    expect(element.variant).toBe('brand');
    expect(element.shadowRoot?.querySelector('button')?.dataset.variant)
      .toBe('brand');

    element.setAttribute('variant', 'secondary');
    expect(element.variant).toBe('neutral');
    expect(element.shadowRoot?.querySelector('button')?.dataset.variant)
      .toBe('neutral');

    element.variant = null;
    expect(element.variant).toBeNull();
    expect(element.shadowRoot?.querySelector('button')?.hasAttribute('data-variant'))
      .toBe(false);
  });

  it('renders icons from an application registry', () => {
    setIconRegistry({
      home: {
        viewBox: '0 0 24 24',
        nodes: [{ tag: 'path', attributes: { d: 'M5 12h14' } }],
      },
    });
    embla.register(EmblaIcon);
    const element = document.createElement('embla-icon');
    element.setAttribute('name', 'home');
    element.setAttribute('stroke-width', '2');
    document.body.append(element);

    const svg = element.shadowRoot?.querySelector('svg');
    const path = svg?.querySelector('path');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(path?.getAttribute('d')).toBe('M5 12h14');
    expect(path?.getAttribute('stroke-width')).toBe('2');
  });

  it('keeps the missing-icon state for unregistered names', () => {
    embla.register(EmblaIcon);
    const element = document.createElement('embla-icon');
    element.setAttribute('name', 'not-installed');
    document.body.append(element);

    expect(element.shadowRoot?.querySelector('.icon-missing')).not.toBeNull();
  });

  it('supports labeled and decorative EmblaIcon semantics', () => {
    setIconRegistry({
      settings: {
        viewBox: '0 0 24 24',
        nodes: [{ tag: 'path', attributes: { d: 'M4 4h16' } }],
      },
    });
    embla.register(EmblaIcon);

    const labeled = document.createElement('embla-icon');
    labeled.setAttribute('name', 'settings');
    labeled.setAttribute('label', 'Settings');
    const decorative = document.createElement('embla-icon');
    decorative.setAttribute('name', 'settings');
    decorative.setAttribute('decorative', '');
    document.body.append(labeled, decorative);

    const labeledSvg = labeled.shadowRoot?.querySelector('svg');
    const decorativeSvg = decorative.shadowRoot?.querySelector('svg');
    expect(labeledSvg?.getAttribute('role')).toBe('img');
    expect(labeledSvg?.getAttribute('aria-label')).toBe('Settings');
    expect(decorativeSvg?.getAttribute('aria-hidden')).toBe('true');
    expect(decorativeSvg?.hasAttribute('role')).toBe(false);
  });

  it('renders an icon before the slotted text in EmblaIconButton', () => {
    setIconRegistry({
      plus: {
        viewBox: '0 0 24 24',
        nodes: [{ tag: 'path', attributes: { d: 'M12 5v14M5 12h14' } }],
      },
    });
    embla.register(EmblaIconButton);
    const element = document.createElement('embla-icon-button');
    element.setAttribute('name', 'plus');
    element.setAttribute('size', '20');
    element.textContent = 'Add';
    document.body.append(element);

    const adapterButton = element.shadowRoot?.querySelector('embla-button');
    const button = adapterButton?.shadowRoot?.querySelector('button');
    const start = button?.querySelector('[part="start"]');
    const label = button?.querySelector('[part="label"]');
    const svg = adapterButton?.querySelector('embla-icon')?.shadowRoot?.querySelector('svg');

    expect(start).not.toBeNull();
    expect(label?.querySelector('slot')).not.toBeNull();
    expect(svg?.getAttribute('width')).toBe('20');
    expect(svg?.querySelector('path')?.getAttribute('d')).toBe('M12 5v14M5 12h14');
  });

  it('supports the icon alias and disabled state on EmblaIconButton', () => {
    embla.register(EmblaIconButton);
    const element = document.createElement('embla-icon-button');
    element.setAttribute('icon', 'save');
    element.setAttribute('disabled', '');
    element.textContent = 'Save';
    document.body.append(element);

    const adapterButton = element.shadowRoot?.querySelector('embla-button');
    expect(adapterButton?.shadowRoot?.querySelector('button')?.disabled).toBe(true);
  });
});

describe('embla.register', () => {
  it('derives a tag once and safely accepts the same constructor again', () => {
    class RepeatableButton extends HTMLElement {}

    expect(embla.register(RepeatableButton)).toBe('repeatable-button');
    expect(embla.register(RepeatableButton)).toBe('repeatable-button');
    expect(customElements.get('repeatable-button')).toBe(RepeatableButton);
  });

  it('rejects invalid derived names and constructor collisions', () => {
    class Button extends HTMLElement {}

    expect(() => embla.register(Button)).toThrow(/at least two words/);

    class FirstCollisionWidget extends HTMLElement {}
    class SecondCollisionWidget extends HTMLElement {}
    embla.register(FirstCollisionWidget);
    Object.defineProperty(SecondCollisionWidget, 'name', {
      value: FirstCollisionWidget.name,
    });

    expect(() => embla.register(SecondCollisionWidget)).toThrow(/another custom-element/);
  });
});

describe('EmblaRouter', () => {
  it('passes the destination context and reports the destination path', () => {
    class TestRouterPage extends HTMLElement {}
    embla.register(TestRouterPage);
    embla.register(EmblaRouter);
    embla.register(EmblaRoute);

    const router = document.createElement('embla-router') as EmblaRouter;
    router.innerHTML = `
      <embla-route path="/profile/:id" component="test-router-page"></embla-route>
    `;
    const changes: CustomEvent[] = [];
    router.addEventListener('route-change', (event) =>
      changes.push(event as CustomEvent)
    );
    document.body.append(router);

    router.navigate('/profile/42?tab=bio', true);
    const page = router.shadowRoot?.querySelector('test-router-page') as
      | (HTMLElement & {
          params?: Record<string, string>;
          query?: URLSearchParams;
          path?: string;
        })
      | null;

    expect(page?.params).toEqual({ id: '42' });
    expect(page?.path).toBe('/profile/42');
    expect(page?.query?.get('tab')).toBe('bio');
    expect(changes.at(-1)?.detail.path).toBe('/profile/42');
  });

  it('removes navigation listeners when disconnected', () => {
    class SecondTestRouterPage extends HTMLElement {}
    embla.register(SecondTestRouterPage);
    embla.register(EmblaRouter);
    embla.register(EmblaRoute);
    embla.register(EmblaLink);

    const router = document.createElement('embla-router') as EmblaRouter;
    router.innerHTML = `
      <embla-route base component="second-test-router-page"></embla-route>
      <embla-route path="/somewhere-else" component="second-test-router-page"></embla-route>
    `;
    document.body.append(router);
    const renderedPage = router.shadowRoot?.querySelector(
      'second-test-router-page'
    );
    router.remove();

    window.dispatchEvent(
      new CustomEvent('embla:navigate', {
        detail: { path: '/somewhere-else' },
      })
    );

    expect(router.shadowRoot?.querySelector('second-test-router-page')).toBe(
      renderedPage
    );
  });

  it('renders inline route content without the configuration element', () => {
    embla.register(EmblaRouter);
    embla.register(EmblaRoute);

    const router = document.createElement('embla-router') as EmblaRouter;
    router.innerHTML = `
      <embla-route base><p>Inline home</p></embla-route>
    `;
    document.body.append(router);

    expect(router.shadowRoot?.firstElementChild?.tagName).toBe('P');
    expect(router.shadowRoot?.textContent).toContain('Inline home');
  });
});

describe('h', () => {
  it('serializes boolean ARIA attributes as true or false', () => {
    const expanded = h('button', { 'aria-expanded': true }) as HTMLElement;
    const collapsed = h('button', { 'aria-expanded': false }) as HTMLElement;

    expect(expanded.getAttribute('aria-expanded')).toBe('true');
    expect(collapsed.getAttribute('aria-expanded')).toBe('false');
  });
});
