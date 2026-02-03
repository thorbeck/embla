import { h } from './jsx-factory';
import './jsx.d.ts';

/**
 * Example web component using Embla's JSX factory
 * 
 * This component demonstrates the standard pattern for building
 * web components with Embla:
 * - Extends HTMLElement
 * - Uses Shadow DOM for encapsulation
 * - Renders with TSX syntax via custom h() JSX factory
 * - Reactive to attribute changes
 * - Supports slot for custom content
 * 
 * Usage:
 * ```html
 * <embla-example title="Hello" description="Example component">
 *   <p>Slotted content goes here</p>
 * </embla-example>
 * ```
 * 
 * Styling:
 * Components using Embla should handle their own styling.
 * Use CSS Modules with ?inline suffix and Constructable Stylesheets:
 * 
 * ```typescript
 * import styles from './my-component.module.css?inline';
 * const sheet = new CSSStyleSheet();
 * sheet.replaceSync(styles);
 * // In render: this.shadowRoot.adoptedStyleSheets = [sheet];
 * ```
 */
export class EmblaExample extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') || 'Example Component';
    const description = this.getAttribute('description') || 'This is a starter example component.';

    // Clear shadow root
    this.shadowRoot.innerHTML = '';

    // Render component with TSX
    const container = (
      <div className="embla-example">
        <div className="header">
          <h2>{title}</h2>
        </div>
        <div className="content">
          <p>{description}</p>
          <slot></slot>
        </div>
      </div>
    );

    // Append to shadow root
    this.shadowRoot.appendChild(container);

    // Note: Styling is intentionally omitted from this example.
    // In your consuming project, import CSS modules and use Constructable Stylesheets
  }

  static get observedAttributes() {
    return ['title', 'description'];
  }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }
}

// Register the custom element
customElements.define('embla-example', EmblaExample);
