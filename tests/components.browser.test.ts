import { userEvent } from '@vitest/browser/context';
import { afterEach, describe, expect, it } from 'vitest';
import { EmblaComponent } from '../src/component';
import { embla } from '../src/embla';
import { EmblaButton } from '../src/components/button';

afterEach(() => {
  document.body.replaceChildren();
  window.history.replaceState({}, '', '/');
});

describe('native browser component behavior', () => {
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
