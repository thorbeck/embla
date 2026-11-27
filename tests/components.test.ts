import { afterEach, describe, expect, it } from 'vitest';
import { EmblaComponent } from '../src/component';
import { embla } from '../src/embla';
import { h } from '../src/jsx-factory';

afterEach(() => {
  document.body.replaceChildren();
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

describe('h', () => {
  it('serializes boolean ARIA attributes as true or false', () => {
    const expanded = h('button', { 'aria-expanded': true }) as HTMLElement;
    const collapsed = h('button', { 'aria-expanded': false }) as HTMLElement;

    expect(expanded.getAttribute('aria-expanded')).toBe('true');
    expect(collapsed.getAttribute('aria-expanded')).toBe('false');
  });
});
