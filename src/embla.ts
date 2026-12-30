/**
 * Converts a PascalCase component class name into a custom-element name.
 * Throws when the result is not a valid multi-word custom-element name.
 */
export function toKebabCase(name: string): string {
  const tagName = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(tagName)) {
    throw new TypeError(
      `Cannot derive a valid custom-element name from "${name}". ` +
      'Component class names must contain at least two words, for example "ProfileCard".'
    );
  }

  return tagName;
}

export const embla = {
  /**
   * Registers a custom element, deriving the tag name from the class name.
   * `DemoBasic` → `demo-basic`, `EmblaRouter` → `embla-router`, etc.
   *
   * Registration is explicit so importing a component module has no side
   * effects. Re-registering the same constructor is safe; a tag-name collision
   * throws instead of leaving the application with a different component.
   */
  register(ctor: CustomElementConstructor, explicitTagName?: string): string {
    const tagName = explicitTagName ?? toKebabCase(ctor.name);

    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(tagName)) {
      throw new TypeError(
        `Cannot register custom element with invalid tag name "${tagName}". ` +
        'Tag names must contain at least two hyphen-separated words.'
      );
    }
    const registered = customElements.get(tagName);

    if (registered && registered !== ctor) {
      throw new Error(
        `Cannot register "${ctor.name}" as <${tagName}> because that tag name ` +
        `belongs to another custom-element constructor.`
      );
    }

    if (!registered) {
      customElements.define(tagName, ctor);
    }

    return tagName;
  },
};
