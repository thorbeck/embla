# Embla component authoring

Use this guide as the single component convention for projects that consume
`@thorbeck/embla`. It is intentionally opinionated so people and AI tools make
the same choices.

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

This convention does not make Embla a design system. Consumers may replace any
supplied visual defaults with their own styles.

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
3. **Attributes are the public input.** Use kebab-case boolean or value
   attributes. Read them in `render()`; do not mirror an unrelated local
   settings model.
4. **Observe all public attributes.** The base class re-renders on observed
   attribute changes. Keep non-visual configuration attributes in the same
   list.
5. **One render path.** Build the full shadow tree from current attributes and
   replace it with `shadowRoot.replaceChildren(...)`. Do not maintain a
   second incremental rendering path.
6. **Shared stylesheets.** Construct each `CSSStyleSheet` once at module scope
   and pass it to the base constructor. In consuming Vite projects, use
   `?inline` imports. Application-owned CSS stays with the consumer; package
   CSS remains structural or provides replaceable defaults.
7. **Explicit registration.** Register once in the application's component
   entrypoint. Importing a component class must not register it as a side
   effect.
8. **Slots are the content API.** Use named slots only when distinct content
   regions are part of the public contract.

For a declarative configuration element, such as `EmblaRoute`, do not use the
shadow-rendering base class. Extend `HTMLElement` and document why it does not
render.

## Public attributes and events

- Keep tag names, attributes, slot names, and event names lowercase and
  kebab-case.
- Use `boolean` attributes by presence. A missing or `"false"` value still
  means true.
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

This makes the published guide the source of truth without duplicating a
different convention in every project.
