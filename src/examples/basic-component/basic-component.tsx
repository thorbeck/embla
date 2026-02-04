import { h } from '../../jsx-factory';
import styles from './basic-component.module.css?inline';

/**
 * Basic web component example using Embla's JSX factory
 * 
 * This component demonstrates the standard pattern for building
 * web components with Embla:
 * - Extends HTMLElement
 * - Uses Shadow DOM for encapsulation
 * - Renders with TSX syntax via custom h() JSX factory
 * - Reactive to attribute changes via observedAttributes
 * - Supports slot for content projection
 * - Uses CSS Modules with Constructable Stylesheets
 * 
 * Usage:
 * ```html
 * <basic-component title="Hello" description="Example component">
 *   <p>Slotted content goes here</p>
 * </basic-component>
 * ```
 */
export class BasicComponent extends HTMLElement {
  private styleSheet: CSSStyleSheet;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    
    // Create Constructable Stylesheet from CSS Module
    this.styleSheet = new CSSStyleSheet();
    this.styleSheet.replaceSync(styles);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') || 'Basic Component';
    const description = this.getAttribute('description') || 'This demonstrates a basic component with CSS modules.';

    // Clear shadow root
    this.shadowRoot.innerHTML = '';

    // Adopt stylesheet
    this.shadowRoot.adoptedStyleSheets = [this.styleSheet];

    // Render component with TSX
    const container = (
      <div className="container">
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
customElements.define('basic-component', BasicComponent);
