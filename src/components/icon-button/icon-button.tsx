import { embla } from '../../embla';
import { EmblaComponent } from '../../component';
import { EmblaButton } from '../button/button';
import {
  normalizeButtonAppearance,
  normalizeButtonSize,
  resolveButtonVariant,
} from '../button/button-api';

export class EmblaIconButton extends EmblaComponent {
  constructor() {
    super([]);
    embla.register(EmblaButton);

    const observer = new MutationObserver(() => {
      if (this.isConnected) this.render();
    });
    observer.observe(this, { childList: true, characterData: true, subtree: true });
  }

  static get observedAttributes(): readonly string[] {
    return [
      'name',
      'icon',
      'size',
      'button-size',
      'appearance',
      'variant',
      'pill',
      'disabled',
      'loading',
      'href',
      'target',
      'rel',
      'download',
      'with-caret',
      'label',
      'aria-label',
    ];
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    let button = this.shadowRoot.querySelector<HTMLElement>('embla-button');
    if (!button) {
      button = document.createElement('embla-button');
      this.shadowRoot.replaceChildren(button);
    }

    const variant = resolveButtonVariant(this.getAttribute('variant'));
    if (variant === null) button.removeAttribute('variant');
    else button.setAttribute('variant', variant);
    button.setAttribute(
      'appearance',
      normalizeButtonAppearance(this.getAttribute('appearance'))
    );
    button.setAttribute(
      'size',
      normalizeButtonSize(this.getAttribute('button-size'))
    );
    this.copyBoolean(button, 'pill');
    this.copyBoolean(button, 'disabled');
    this.copyBoolean(button, 'loading');
    this.copyBoolean(button, 'with-caret');
    this.copyAttribute(button, 'href');
    this.copyAttribute(button, 'target');
    this.copyAttribute(button, 'rel');
    this.copyAttribute(button, 'download');

    const name = this.getAttribute('name') ?? this.getAttribute('icon');
    const iconSize = this.getAttribute('size') ?? '18';
    const text = this.textContent?.trim() ?? '';
    const accessibleLabel =
      this.getAttribute('label') ?? this.getAttribute('aria-label');

    if (accessibleLabel) button.setAttribute('label', accessibleLabel);
    else button.removeAttribute('label');
    if (this.hasAttribute('aria-label')) {
      button.setAttribute('aria-label', this.getAttribute('aria-label') ?? '');
    } else {
      button.removeAttribute('aria-label');
    }

    button.replaceChildren();
    if (name) {
      const icon = document.createElement('embla-icon');
      icon.setAttribute('name', name);
      icon.setAttribute('size', iconSize);
      icon.setAttribute('decorative', '');
      if (text) icon.setAttribute('slot', 'start');
      button.append(icon);
    }
    if (text) button.append(document.createTextNode(text));
  }

  private copyAttribute(target: HTMLElement, name: string): void {
    const value = this.getAttribute(name);
    if (value === null) target.removeAttribute(name);
    else target.setAttribute(name, value);
  }

  private copyBoolean(target: HTMLElement, name: string): void {
    if (this.hasAttribute(name)) target.setAttribute(name, '');
    else target.removeAttribute(name);
  }
}
