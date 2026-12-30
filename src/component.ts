/**
 * Base class for Embla's standard shadow-DOM rendering lifecycle.
 * Concrete classes declare observed attributes and implement render().
 * The default implementation may replace the shadow tree; stateful components
 * may preserve nodes and apply targeted updates in the same render method.
 */
export abstract class EmblaComponent extends HTMLElement {
  readonly #stylesheets: readonly CSSStyleSheet[];
  #preUpgradePropertiesApplied = false;

  constructor(stylesheets: readonly CSSStyleSheet[] = []) {
    super();
    this.#stylesheets = stylesheets;
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.applyPreUpgradeProperties();

    if (this.shadowRoot) {
      this.shadowRoot.adoptedStyleSheets = [...this.#stylesheets];
    }

    this.render();
  }

  static get preUpgradeProperties(): readonly string[] {
    return [];
  }

  private applyPreUpgradeProperties(): void {
    if (this.#preUpgradePropertiesApplied) return;
    this.#preUpgradePropertiesApplied = true;

    const properties =
      (this.constructor as typeof EmblaComponent).preUpgradeProperties;
    const values = this as unknown as Record<string, unknown>;

    for (const name of properties) {
      if (!Object.prototype.hasOwnProperty.call(this, name)) continue;
      const value = values[name];
      Reflect.deleteProperty(this, name);
      Reflect.set(values, name, value);
    }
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
