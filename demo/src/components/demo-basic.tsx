import { h, Fragment } from '@thorbeck/embla';

export class DemoBasic extends HTMLElement {
  private sheet = new CSSStyleSheet();

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.sheet.replaceSync(`
      :host { display: block; }
      .card {
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        padding: 1.5rem;
        background: #fff;
      }
      h3 { margin: 0 0 0.5rem; color: #333; font-size: 1.25rem; }
      p { margin: 0 0 1rem; color: #666; }
      ::slotted(*) { margin-top: 0.5rem; }
    `);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') ?? 'Demo Component';
    const description = this.getAttribute('description') ?? '';

    this.shadowRoot.innerHTML = '';
    this.shadowRoot.adoptedStyleSheets = [this.sheet];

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
