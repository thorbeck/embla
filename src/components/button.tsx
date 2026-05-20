import { h } from '../jsx-factory';
import { componentSheet } from '../styles/component';
import styles from './button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class EmblaButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['variant', 'disabled', 'type'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const disabled = this.hasAttribute('disabled');
    const type = (this.getAttribute('type') ?? 'button') as 'button' | 'submit' | 'reset';

    this.shadowRoot.innerHTML = '';
    this.shadowRoot.adoptedStyleSheets = [componentSheet, sheet];

    this.shadowRoot.appendChild(
      <button type={type} disabled={disabled}>
        <slot></slot>
      </button>
    );
  }
}
