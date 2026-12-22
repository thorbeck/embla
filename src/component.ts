/**
 * Base class for Embla's standard shadow-DOM rendering lifecycle.
 * Concrete classes declare observed attributes and implement render().
 * The default implementation may replace the shadow tree; stateful components
 * may preserve nodes and apply targeted updates in the same render method.
 */
export abstract class EmblaComponent extends HTMLElement {
  readonly #stylesheets: readonly CSSStyleSheet[];

  constructor(stylesheets: readonly CSSStyleSheet[] = []) {
    super();
    this.#stylesheets = stylesheets;
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    if (this.shadowRoot) {
      this.shadowRoot.adoptedStyleSheets = [...this.#stylesheets];
    }

    this.render();
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null
  ): void {
    if (oldValue !== newValue && this.isConnected) {
      this.render();
    }
  }

  protected abstract render(): void;
}
