# Embla component authoring

Use this guide as the single component convention for projects that consume
`@thorbeck/embla`. Embla is an opinionated, standards-based personal UI
foundation and design system: it may provide tokens, structural CSS,
replaceable visual defaults, and reusable components, while consuming projects
own project-specific presentation and themes.

It is intentionally opinionated so people and AI tools make the same choices,
but it is not a framework and does not require every reusable visual pattern to
become a custom element.

## Consumer setup

Install the package and use this TypeScript JSX configuration:

```json
{
  "compilerOptions": {
    "jsx": "react",
    "jsxFactory": "h",
    "jsxFragmentFactory": "Fragment"
  }
}
```

Import from the package root:

```ts
import { h, Fragment } from '@thorbeck/embla';
```

Keep the JSX configuration and the entrypoint identical in every application.

## CSS ownership

Embla may ship CSS that is required for a component to function consistently:
optional document resets, structural shadow-root rules, and replaceable visual
defaults for components distributed by the package.

For application-owned components, the consuming project owns presentation. For
components that live in Embla:

1. Keep structural rules separate from visual defaults.
2. Expose visual defaults through documented `--embla-*` custom properties.
3. Expose styleable internal elements with `part` when useful.
4. Avoid depending on a project-specific theme or design token.
5. Keep defaults removable or overrideable without changing behavior.

Consumers may replace or remove supplied visual defaults with their own styles.
Native HTML styled with Embla tokens is preferred when it already provides the
needed behavior and accessibility. Add a custom element only when it adds
meaningful encapsulation or behavior, such as reusable interactive state,
protected internal structure, native integration, or a stable public component
contract.

Shadow DOM is useful for component internals, but it is not mandatory for every
reusable visual pattern. A declarative configuration element or native
integration element may extend `HTMLElement` directly when rendering no shadow
tree is intentional and documented.

## Native controls first

Prefer native HTML when the platform already provides the required semantics.
Styled native controls should preserve their names, focus, keyboard behavior,
disabled state, validation, and form participation rather than recreating those
behaviors in a custom element.

Use an Embla custom-element wrapper only when it adds meaningful encapsulation
or a stable component behavior that native HTML does not provide. Do not silently
promise form association for a wrapper whose implementation contains an
unassociated button in Shadow DOM.

Embla's optional button stylesheet demonstrates the native-control boundary:
native `<button>` elements receive Embla variants and custom properties directly,
so submit, reset, validation, and form reset remain platform behavior.

## Compatibility and web-platform adoption

Embla intentionally embraces modern and emerging HTML, CSS, DOM, and Web APIs
when they reduce complexity or provide meaningful value. Baseline status is
informative, not an automatic adoption gate. Prefer native semantics and
progressive enhancement; it is acceptable for unsupported optional appearance
or nonessential behavior to degrade when the essential experience remains
functional and accessible.

Distinguish foundational requirements from optional enhancements:

- A foundational feature is required for essential interaction, accessibility,
  or form semantics. It must not silently break supported scenarios.
- An optional enhancement adds nonessential capability or appearance and should
  degrade gracefully without duplicating its behavior in JavaScript.

Consuming projects own their browser support requirements and any necessary
polyfills, shims, transpilation, compatibility adapters, or additional
fallbacks. Embla does not ship or automatically load these layers. It also does
not add duplicated implementations solely to make one project support wider
browser coverage. Compatibility needs in a consuming project do not
automatically complicate Embla.

For example:

- **Harmless visual degradation:** an unsupported gradient, container query,
  or visual effect leaves the native layout and interaction intact.
- **Capability-dependent feature:** a component uses feature detection before
  exposing an optional platform capability while preserving native semantics
  and a usable fallback.
- **Consumer-owned polyfill:** a consuming project imports or registers a
  polyfill needed by that project's browser targets. Embla neither ships it nor
  loads it automatically.

Before adopting a web-platform feature, verify that it is relevant to Embla,
reduces complexity or provides meaningful value, preserves native semantics,
uses feature detection when necessary, and has documented known limitations.
Baseline status alone does not decide adoption. Test proportionately in
real Chromium, Firefox, WebKit, and relevant actual-Safari scenarios.

Latest stable Chromium, Firefox, and Safari are the current Embla testing
target, not a promise of uniform support for every new enhancement and not a
promise of legacy-version support. A proposed foundational feature that would
change that contract requires a documented tradeoff and an explicit decision
before adoption.

## Canonical component

```tsx
import { EmblaComponent, h } from '@thorbeck/embla';
import styles from './profile-card.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class ProfileCard extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['name', 'disabled'];
  }

  constructor() {
    super([sheet]);
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const name = this.getAttribute('name') ?? 'Unknown';
    const disabled = this.hasAttribute('disabled');

    this.shadowRoot.replaceChildren(
      <article className="profile-card" aria-disabled={disabled ? 'true' : 'false'}>
        <h2>{name}</h2>
        <slot></slot>
      </article>
    );
  }
}
```

Register once at the application's public component entrypoint:

```ts
import { embla } from '@thorbeck/embla';
import { ProfileCard } from './components/profile-card';

embla.register(ProfileCard);
```

This exact structure defines the supported pattern:

1. **One class per component.** Give it a PascalCase, multi-word name such as
   `ProfileCard`. `embla.register(ProfileCard)` derives `<profile-card>`.
2. **Open shadow DOM.** `EmblaComponent` creates it in the constructor and
   renders on connection.
3. **Attributes are serializable configuration.** Use kebab-case boolean or
   value attributes. Read them in `render()`; do not mirror an unrelated local
   settings model.
4. **Observe all public attributes.** The base class re-renders on observed
   attribute changes. Keep non-visual configuration attributes in the same
   list.
5. **Use full replacement when safe.** Build the full shadow tree from current
   inputs and replace it with `shadowRoot.replaceChildren(...)`. This is the
   default for simple presentational components.
6. **Use targeted updates when persistence matters.** For interactive state,
   preserve the existing nodes and update only their relevant properties when
   replacement would lose focus, selection, input value, animation, open dialog
   or popover state, or node identity.
7. **Shared stylesheets.** Construct each `CSSStyleSheet` once at module scope
   and pass it to the base constructor. In consuming Vite projects, use
   `?inline` imports. Application-owned CSS stays with the consumer; package
   CSS remains structural or provides replaceable defaults.
8. **Explicit registration.** Register once in the application's component
   entrypoint. Importing a component class must not register it as a side
   effect.
9. **Slots are the content API.** Use named slots only when distinct content
   regions are part of the public contract.

For a declarative configuration element, such as `EmblaRoute`, do not use the
shadow-rendering base class. Extend `HTMLElement` and document why it does not
render.

## Persistent DOM example

Use the same `EmblaComponent` lifecycle and `render()` method for a persistent
shadow tree. Create stable nodes on the first render, then update them
targetedly:

```tsx
export class StatefulEditor extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['label'];
  }

  #status = 'idle';

  get status(): string {
    return this.#status;
  }

  set status(value: string) {
    this.#status = value;
    if (this.isConnected) this.render();
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    let input = this.shadowRoot.querySelector('input');
    if (!input) {
      input = document.createElement('input');
      this.shadowRoot.append(input);
    }

    input.setAttribute('aria-label', this.getAttribute('label') ?? 'Editor');
    input.dataset.status = this.#status;
  }
}
```

Do not replace `input` when `label` or `status` changes. Keep this exception
coherent: one component class, one `render()` path, native DOM nodes, and
targeted updates. Do not add diffing, a virtual DOM, or a separate reactive
rendering framework.

## Shared foundations and overrides

Package foundations are exposed as `--embla-*` CSS custom properties in
`tokens.css`. The default color foundation uses the pinned, locally packaged
Web Awesome 3.16.0 Shoelace palette. Brand is blue, neutral is gray, success
is green, warning is yellow, danger is red, and info is cyan. Spacing uses the
`--embla-space-*` scale, control dimensions use
`--embla-size-control-*`, typography uses `--embla-text-*` and font-family hooks
`--embla-font-sans` / `--embla-font-heading`, borders/radii use
`--embla-border-*` and `--embla-radius-*`, elevation uses `--embla-shadow-*`,
motion uses `--embla-motion-*`, and focus use `--embla-focus-*`.

Embla uses platform system fonts by default. The public
`--embla-font-sans` and `--embla-font-heading` hooks cascade through document,
subtree, element, and Shadow DOM boundaries. Consumers own custom font loading:
declare their own `@font-face` rules or use installed families, then override
the public hooks in a consumer theme. Do not assign branded font families inside
package component internals. The legacy `fonts.css` subpath is deprecated and
is retained only as an empty compatibility export for migration.

`tokens.css` is optional and independently importable. Shared foundation
tokens must use literal fallbacks in package component CSS, while public
component aliases remain the first override. For example:

```css
embla-button {
  --embla-button-gap: 1rem;
  --embla-radius-md: 0.5rem;
}
```

The element-level button alias wins over the shared radius and spacing
foundations. Consumers should override the shared foundation for multiple
components or the component alias for one component, not copy package CSS.
Custom properties cascade normally through document, subtree, element, and
Shadow DOM boundaries.

## Semantic color contexts

The optional `tokens.css` foundation provides independent semantic variants:
`embla-neutral`, `embla-brand`, `embla-success`, `embla-warning`, and
`embla-danger`. Use these utility classes to establish a context on a native
element or shadow host. They do not directly paint arbitrary HTML.

Each context exposes quiet, normal, and loud paired fill/border/on tokens:

```css
--embla-color-fill-quiet
--embla-color-border-quiet
--embla-color-on-quiet
--embla-color-fill-normal
--embla-color-border-normal
--embla-color-on-normal
--embla-color-fill-loud
--embla-color-border-loud
--embla-color-on-loud
```

It also exposes generic `--embla-color-fill`, `--embla-color-border`,
`--embla-color-on`, and paired hover/active aliases. A nested utility class
overrides an inherited context, and explicit element or component custom
properties remain the highest consumer-owned hooks. Shadow controls receive
context variables normally; their public component hooks remain authoritative.

Variant resolution is separate from CSS context inheritance. A missing button
`variant` attribute inherits the nearest semantic utility context and otherwise
falls back to neutral. A valid explicit variant overrides it. An invalid variant
normalizes to neutral. Removing the attribute resumes inheritance; this behavior
applies live to custom elements and compatibility adapters.

Button styling consumes the paired semantic variant tokens rather than
primary/secondary/tertiary action tokens. Those obsolete action-token names
have been removed. Keep the independent danger, feedback, disabled, and
loading roles for their respective purposes.

## CSS schemes and themes

Embla separates scheme selection from consumer visual identity:

- Primitive palette tokens are stable named colors.
- Semantic role/state/action tokens describe interface meaning.
- Component aliases such as `--embla-button-*` are public component hooks.

Import `@thorbeck/embla/tokens.css` for the package defaults. No
`data-theme` attribute selects the system scheme, and `prefers-color-scheme`
updates while the page remains open. Use `data-theme="light"` or
`data-theme="dark"` for an explicit document or nested scope. Direct
`color-scheme: light` or `color-scheme: dark` declarations are also supported.
An explicit local or root selector takes precedence over the system fallback.

Consumer-owned selectors and custom properties own visual identity and may
change primitives, semantic tokens, or public component hooks. Custom
properties inherit through Shadow DOM; package aliases must not mask a public
override set on an ancestor or component element. Normal CSS cascade
specificity applies, without requiring Embla cascade layers.

`reset.css`, `tokens.css`, `button.css`, and component stylesheets are optional
and independently usable. In particular, reset import order must not defeat an
explicit scheme. For native controls, import `button.css` and compose a
semantic variant, appearance, and optional size/pill class, for example
`<button class="embla-brand embla-outlined embla-size-l">`. The `embla-button`
class remains an optional base style for a default button; links are styled
only when explicitly given `a.embla-button`. For package components, the
component stylesheet supplies usable fallbacks and public `--embla-*` hooks.

Preference persistence, initial selection before first paint, switch controls,
and application-wide styling belong to the consumer. Do not require a theme
JavaScript controller or runtime dependency.
An optional early `<meta name="color-scheme" content="light dark">` hint can
make native browser UI available before application CSS loads.

## Public attributes and events

- Keep tag names, attributes, slot names, and event names lowercase and
  kebab-case.
- Use `boolean` attributes by presence. A missing or `"false"` value still
  means true.
- Use typed properties for structured data or programmatic state. Prefer
  attributes for declarative serializable configuration. Reflect selectively:
  do not reflect every property or use reflection as a substitute for observed
  attributes.
- Use methods for imperative behavior and events for outward communication.
- Do not set a property from an attribute callback and then reflect it back
  unless the public contract explicitly requires reflection.
- Properties set before connection or upgrade are read during the first
  `connectedCallback()` render for relevant public properties declared by
  `static preUpgradeProperties`. Attribute changes while disconnected do not
  render until connection; reconnection runs `render()` and reads current
  attributes and properties. Embla does not provide a general reactive property
  framework or automatic upgrade behavior for arbitrary application properties.
- Prefer public properties with explicit types and stable semantics. For
  example, a property may accept `readonly string[]`, an object, or an enum
  without serializing structured data into an attribute.
- Prefer native events. For a custom event, dispatch one documented event with
  a typed `detail`:

```ts
this.dispatchEvent(
  new CustomEvent<{ selectedId: string }>('selection-change', {
    detail: { selectedId },
    bubbles: true,
    composed: true,
  })
);
```

- Add stable JSX types for a component that lives in Embla. Do not add a
  package-global declaration for an application-local component.

## Storybook

Register the component with `embla.register` in the story setup, render the
real custom element, and expose public attributes as Storybook controls. Do
not call private methods or `render()` from a story.

## Moving a component into or out of Embla

Before moving a component, complete this checklist:

- [ ] The class, tag, attributes, slots, and events follow this guide.
- [ ] Dependencies use only browser APIs plus `@thorbeck/embla`.
- [ ] The component distinguishes foundational behavior from optional enhancements and documents known limitations.
- [ ] Unsupported optional behavior degrades without duplicating native semantics or introducing a compatibility subsystem.
- [ ] Any consumer browser-coverage requirement remains in the consumer, including polyfills and compatibility adapters.
- [ ] A proposed foundational feature does not change the browser support contract without documented tradeoffs and a decision.
- [ ] Adoption value, native semantics, feature detection, and proportionate real-browser testing have been reviewed.
- [ ] Styles are either transferable component styles or are replaced with
      the destination project's ownership boundary, with visual defaults
      documented through custom properties or `part`.
- [ ] Stable public types have moved with the component.
- [ ] The registration call, Storybook story, and public export moved to the
      destination.
- [ ] Consumers import from the destination package root and no longer import
      an implementation file.
- [ ] The build, consumer type check, and package-content smoke check pass
      after updating imports.

## AI tool instruction for consuming repositories

Add this short rule to the repository's AI instructions:

> Components using Embla must follow `node_modules/@thorbeck/embla/COMPONENT_AUTHORING.md`.
> Do not introduce an alternative component base class, lifecycle, registration
> method, attribute convention, or rendering pattern.
> Do not add Embla-owned polyfills or compatibility subsystems for one project's
> wider browser coverage. Keep that work in the consuming project, and preserve
> native semantics and graceful degradation.

This makes the published guide the source of truth without duplicating a
different convention in every project.
