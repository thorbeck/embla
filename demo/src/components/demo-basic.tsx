import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-basic.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class DemoBasic extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') ?? 'Demo Component';
    const description = this.getAttribute('description') ?? '';

    this.shadowRoot.innerHTML = '';
    this.shadowRoot.adoptedStyleSheets = [sheet];

    this.shadowRoot.appendChild(
      <div className="card">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        <slot></slot>
      </div>
    );
  }

  static get observedAttributes() {
    return ['title', 'description'];
  }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) this.render();
  }
}
