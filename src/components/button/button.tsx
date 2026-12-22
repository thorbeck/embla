import { h } from '../../jsx-factory';
import { EmblaComponent } from '../../component';
import { componentSheet } from '../../styles/component';
import styles from './button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class EmblaButton extends EmblaComponent {
  constructor() {
    super([componentSheet, sheet]);
  }

  static get observedAttributes(): readonly string[] {
    return ['variant', 'disabled', 'loading'];
  }

  protected render() {
    if (!this.shadowRoot) return;

    const disabled = this.hasAttribute('disabled') || this.hasAttribute('loading');
    this.shadowRoot.replaceChildren(
      <button part="button" type="button" disabled={disabled}>
        <slot></slot>
      </button>
    );
  }
}
