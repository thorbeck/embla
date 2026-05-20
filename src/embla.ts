function toKebabCase(name: string): string {
  return name.replace(/[A-Z]/g, (c, i) => (i > 0 ? '-' : '') + c.toLowerCase());
}

export const embla = {
  /**
   * Registers a custom element, deriving the tag name from the class name.
   * `DemoBasic` → `demo-basic`, `EmblaRouter` → `embla-router`, etc.
   * Safe to call multiple times; skips registration if the tag is already defined.
   */
  register(ctor: CustomElementConstructor): void {
    const tagName = toKebabCase(ctor.name);
    if (!customElements.get(tagName)) {
      customElements.define(tagName, ctor);
    }
  },
};
