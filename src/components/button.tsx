import { h } from '../jsx-factory';
import { EmblaComponent } from '../component';
import { componentSheet } from '../styles/component';
import styles from './button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class EmblaButton extends EmblaComponent {
  constructor() {
    super([componentSheet, sheet]);
  }

  static get observedAttributes() {
    return ['variant', 'disabled', 'type'];
  }

  protected render() {
    if (!this.shadowRoot) return;

    const disabled = this.hasAttribute('disabled');
    const type = (this.getAttribute('type') ?? 'button') as 'button' | 'submit' | 'reset';

    this.shadowRoot.innerHTML = '';
    this.shadowRoot.appendChild(
      <button type={type} disabled={disabled}>
        <slot></slot>
      </button>
    );
  }
}
