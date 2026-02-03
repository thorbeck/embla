import { h } from '../jsx-factory';

export class EmblaLink extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['href', 'replace'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const href = this.getAttribute('href') || '/';

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = '';

      const anchor = (
        <a href={href} onClick={this.handleClick}>
          <slot></slot>
        </a>
      ) as HTMLAnchorElement;

      this.shadowRoot.appendChild(anchor);
    }
  }

  private handleClick = (event: MouseEvent) => {
    // Allow default behavior for modified clicks (ctrl, cmd, middle-click, etc.)
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.button !== 0
    ) {
      return;
    }

    // Prevent default link behavior
    event.preventDefault();

    const href = this.getAttribute('href') || '/';
    const replace = this.hasAttribute('replace');

    // Dispatch custom navigation event
    window.dispatchEvent(
      new CustomEvent('embla:navigate', {
        detail: { path: href, replace },
        bubbles: true,
        composed: true
      })
    );
  };
}

customElements.define('embla-link', EmblaLink);
