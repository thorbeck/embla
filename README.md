# Embla

Functional web component library for building native web components with TypeScript and JSX.

## Philosophy

Embla is an opinionated, standards-based personal UI foundation and design
system. It provides native web components, reusable behavior and defaults, and
optional CSS while leaving project-specific themes and presentation to consuming
projects. It is primarily maintained for the author's own projects and is not a
framework.

Embla embraces modern and emerging HTML, CSS, DOM, and Web APIs when they reduce
complexity or provide meaningful value. Baseline status is useful information,
but is not an automatic adoption gate. Progressive enhancement is the default:
prefer native semantics and behavior, accept simpler appearance or reduced
nonessential capabilities when a browser lacks an enhancement, and avoid
unnecessary emulation or visual parity.

Consuming projects own their browser support requirements. If a project must
support older browsers or engines, wider browser capabilities, or essential
behavior on those browsers, the project owns its polyfills, shims,
transpilation, compatibility adapters, and additional fallbacks. Embla does not
ship or automatically load legacy support layers or duplicate implementations
for broader coverage. A compatibility need in one project is not a reason to
complicate Embla.

### What Embla Provides

- ✅ Custom JSX factory (`h`, `Fragment`) for TSX syntax
- ✅ TypeScript type definitions for JSX elements
- ✅ Zero runtime dependencies
- ✅ Example component pattern
- ✅ Replaceable baseline CSS and a small built-in component set

### What Embla Does NOT Provide

- ❌ Project-specific themes or presentation rules
- ❌ Framework abstractions
- ❌ Polyfills, compatibility runtimes, or duplicated implementations for
  wider browser coverage

Embla-provided CSS is deliberately limited. It supplies optional reset,
structural, and default component rules so shipped components work predictably.
Visual defaults are exposed through CSS custom properties and component parts so
consuming projects can replace or theme them without changing Embla behavior.

## Design-system vocabulary

Embla groups capabilities at three levels:

- **Foundations** are the shared tokens and optional CSS entrypoints.
- **Primitives** are reusable composition or behavior that can stand on its own.
  Native HTML and CSS are valid primitives.
- **Composed/specialized components** combine primitives for a reusable
  interface pattern. Project-specific presentation and specialized behavior
  remain consumer-owned unless a stable, reusable need emerges.

The labels below distinguish what is present today from possible future
candidates. "Candidate" means an example or direction for taxonomy reference,
not a commitment to ship or a claim that the item already exists.

| Group | Current Embla capabilities | Examples and candidates |
| --- | --- | --- |
| **Layout** | Optional CSS ships class-based `.embla-grid` and `.embla-stack` layout primitives for native elements. | Unequal or asymmetric layouts remain consumer-owned CSS. |
| **Actions** | `EmblaButton`, `EmblaIcon`, and the native `<button>` plus `embla-button` stylesheet. | Button group, toggle button, and menu. |
| **Forms and input** | Optional CSS supports native input, textarea, select, checkbox/radio choices, and CSS-only Field composition. | Switch, slider, and more specialized form primitives. |
| **Overlays** | No overlay component is currently shipped. | Dialog, popover, tooltip, and drawer. |
| **Navigation** | `EmblaRouter`, `EmblaRoute`, and `EmblaLink`. | Tabs, breadcrumbs, and pagination. |
| **Feedback** | No dedicated feedback component is currently shipped. | Alert, toast, badge, spinner, progress, and skeleton. |
| **Surfaces** | Optional CSS ships the semantic `.embla-surface` containment primitive. | Card and panel compositions remain native-element or application-owned patterns. |
| **Disclosure** | No disclosure component is currently shipped. | Collapsible and accordion. |
| **Data presentation** | No package data-presentation component is currently shipped. | Table, list, description list, and avatar. |

Layout composition favors declarative markup for repeated uniform structures:
use CSS Grid for layout composition and Flexbox for component internals when it
fits. These are preferences, not prohibitions. Any Grid child should be usable
as a native element directly; no mandatory grid-item wrapper should be imposed.
Native CSS remains the appropriate tool for unequal or project-specific layout
patterns.

### Layout primitives

Import the optional layout stylesheet:

```ts
import '@thorbeck/embla/layout.css';
```

Use semantic elements or ordinary custom elements directly as Grid children:

```html
<section class="embla-grid" style="--embla-grid-columns: 3;">
  <article>One</article>
  <div>Two</div>
  <section>Three</section>
</section>

<div class="embla-grid embla-grid-responsive" style="--embla-grid-min: 12rem;">
  <article>Reflows by available width</article>
  <div>Another item</div>
</div>

<main class="embla-stack">
  <h2>Natural height</h2>
  <p>Variable-height content remains natural.</p>
</main>
```

Grid defaults to one equal column. Set `--embla-grid-columns` for a fixed
equal-column count, or add `.embla-grid-responsive` for intrinsic reflow. Set
`--embla-grid-min` to control the minimum responsive item size. Stack uses
natural row sizing by default; add `.embla-stack-equal` to opt into equal
implicit rows.

Spacing uses `--embla-grid-gap` or `--embla-stack-gap`. Both fall back to
`--embla-space-4` and retain a literal `1rem` fallback when `tokens.css` is
not imported. Layout elements do not create accessibility roles or runtime
behavior.

The major-release migration removes the `embla-grid` and `embla-stack` tags:
apply the `embla-*` classes to semantic native elements or ordinary custom
elements instead. Replace `responsive` with
`class="embla-grid embla-grid-responsive"` and `equal` with
`class="embla-stack embla-stack-equal"`.

### Surface primitive

Import the optional surface stylesheet:

```ts
import '@thorbeck/embla/surface.css';
```

Apply `.embla-surface` to an ordinary semantic element. It adds no tag, heading,
landmark, region, interactive behavior, or application-specific visual variant:

```html
<article class="embla-surface">
  <h2>Card heading</h2>
  <p>Ordinary card content.</p>
</article>

<section class="embla-surface">
  <h2>Panel heading</h2>
  <p>Ordinary panel content.</p>
</section>
```

The surface contract exposes:

- `--embla-surface-background`
- `--embla-surface-color`
- `--embla-surface-border-width`
- `--embla-surface-border-color`
- `--embla-surface-border-radius`
- `--embla-surface-padding`
- `--embla-surface-shadow`

Defaults use `--embla-color-surface`, `--embla-color-text-primary`,
`--embla-color-border-decorative`, `--embla-border-width`,
`--embla-radius-md`, `--embla-space-4`, and literal fallbacks when tokens.css
is omitted. Elevation is opt-in: set `--embla-surface-shadow` to a
`--embla-shadow-*` token or a consumer-owned shadow value. For example:

```css
.profile-card {
  --embla-surface-shadow: var(--embla-shadow-md, 0 4px 12px rgb(0 0 0 / 0.16));
  --embla-surface-padding: var(--embla-space-6, 1.5rem);
}
```

### Native forms and Field composition

Import the optional form stylesheet:

```ts
import '@thorbeck/embla/form.css';
```

Use native labels and controls directly. `.embla-field` provides only the shared
layout; `.embla-label`, `.embla-control`, `.embla-hint`, and `.embla-error`
provide optional visual defaults. Link a hint or validation message with
`aria-describedby`, and reflect an invalid state with `aria-invalid="true"`:

```html
<form>
  <div class="embla-field">
    <label class="embla-label" for="name">
      Name <span class="embla-label-required" aria-hidden="true">*</span>
    </label>
    <input
      id="name"
      class="embla-control"
      name="name"
      required
      aria-invalid="true"
      aria-describedby="name-hint name-error"
    >
    <p id="name-hint" class="embla-hint">Use the name you prefer.</p>
    <p id="name-error" class="embla-error" role="alert">A name is required.</p>
  </div>
</form>
```

Textarea and select controls use the same `.embla-control` class:

```html
<label class="embla-label" for="notes">Notes</label>
<textarea id="notes" class="embla-control" name="notes"></textarea>

<label class="embla-label" for="role">Role</label>
<select id="role" class="embla-control" name="role">
  <option>Designer</option>
  <option>Developer</option>
</select>
```

Keep native checkbox and radio behavior visible. Wrap a radio group in
`fieldset.embla-choice-group` and use `.embla-choice-row` plus
`.embla-choice` for spacing:

```html
<fieldset class="embla-choice-group">
  <legend>Plan</legend>
  <div class="embla-choice-list">
    <label class="embla-choice-row">
      <input class="embla-choice" type="radio" name="plan" value="basic" checked>
      Basic
    </label>
    <label class="embla-choice-row">
      <input class="embla-choice" type="radio" name="plan" value="plus">
      Plus
    </label>
  </div>
</fieldset>
```

The form stylesheet exposes field and control hooks including
`--embla-field-gap`, `--embla-field-label-*`, `--embla-field-hint-*`,
`--embla-field-error-*`, `--embla-control-*`, `--embla-choice-*`,
and `--embla-choice-row-gap`. Shared spacing, typography, border, radius,
focus, feedback, disabled, and color tokens remain fallbacks. The stylesheet
retains literal fallback values when `tokens.css` is omitted.

This is CSS and native HTML only. It does not add a custom element, form
controller, validation framework, or duplicate native control state. Native
labels, keyboard focus, disabled state, browser validation, submission, and reset
remain owned by the browser. Specialized controls remain consumer-owned until a
stable reusable need emerges.

Embla will grow based on project needs rather than as a promise to provide a
comprehensive widget library. Prefer native elements and CSS when they already
provide the required semantics and behavior, and add an Embla primitive or
composed component only when it adds meaningful reusable behavior or
encapsulation.

## Installation

```bash
npm install @thorbeck/embla
```

## Usage

### Basic Setup

1. Install embla:

```bash
npm install @thorbeck/embla
```

2. Configure TypeScript for JSX in your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "jsx": "react",
    "jsxFactory": "h",
    "jsxFragmentFactory": "Fragment"
  }
}
```

3. Import embla in your `.tsx` files:

```typescript
import { h, Fragment } from '@thorbeck/embla';
```

The package's declaration entrypoint includes Embla's JSX types automatically.
For the authoritative component lifecycle, attributes, properties, styles,
registration, persistent-DOM exceptions, Storybook, and portability convention, see
[COMPONENT_AUTHORING.md](COMPONENT_AUTHORING.md).

### Creating a Web Component

```tsx
import { EmblaComponent, h } from '@thorbeck/embla';
import styles from './my-component.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class MyComponent extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['title'];
  }

  constructor() {
    super([sheet]);
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') ?? 'Default Title';

    this.shadowRoot.replaceChildren(
      <div className="my-component">
        <h2>{title}</h2>
        <slot></slot>
      </div>
    );
  }
}
```

Register component classes once in an application entrypoint:

```ts
import { embla } from '@thorbeck/embla';
import { MyComponent } from './components/my-component';

embla.register(MyComponent);
```

### Styling Components

Styles for application-owned components belong to the consuming project. With
Vite, import CSS Modules with `?inline`, construct the stylesheet once, and
pass it to `EmblaComponent` as shown above.

The package also publishes optional CSS entrypoints:

```ts
import '@thorbeck/embla/reset.css';
import '@thorbeck/embla/tokens.css';
import '@thorbeck/embla/layout.css';
import '@thorbeck/embla/surface.css';
import componentStyles from '@thorbeck/embla/component.css?inline';

const componentSheet = new CSSStyleSheet();
componentSheet.replaceSync(componentStyles);
```

- `reset.css` is an optional document-level reset.
- `fonts.css` is a deprecated compatibility export. It declares no font
  faces and no longer downloads or loads font assets.
- `tokens.css` provides optional primitive and semantic color tokens with
  light/dark mappings.
- `component.css` contains structural rules for a shadow root.
- `layout.css` provides CSS-only Grid and Stack primitives.
- `surface.css` provides a CSS-only, semantic-element-friendly Surface class.
- Built-in component defaults use replaceable custom properties and exposed
  shadow parts. For example, style `EmblaButton` with
  `embla-button::part(button)` or its `--embla-button-*` properties.

Embla tokens are organized as:

- Primitive palette compatibility tokens (`--embla-color-neutral-*`,
  `--embla-color-blue-*`, and legacy `--embla-color-orange-*`)
- Semantic variant contexts (`embla-neutral`, `embla-brand`, `embla-success`,
  `embla-warning`, and `embla-danger`) and paired fill/border/on aliases
- Semantic role tokens (`--embla-color-background`, `--embla-color-text-primary`,
  `--embla-color-focus-ring`, etc.)
- Non-color foundations (`--embla-space-*`, `--embla-size-*`,
  `--embla-text-*`, `--embla-border-*`, `--embla-radius-*`,
  `--embla-shadow-*`, `--embla-motion-*`, `--embla-focus-*`)
- Component aliases (`--embla-button-*`)

Embla's default color foundation uses the pinned Web Awesome 3.16.0 Shoelace
palette, distributed locally in the package. Brand is blue, neutral is gray,
success is green, warning is yellow, danger is red, and info is cyan. The
upstream palette is activated at root scope and also supports
`wa-palette-shoelace`, `wa-brand-*`, `wa-neutral-*`, `wa-success-*`,
`wa-warning-*`, and `wa-danger-*` variants for consumers that want to change
a palette or semantic hue. The optional
`@thorbeck/embla/shoelace.css` export exposes the pinned palette asset directly.

Existing orange primitive names remain available as documented compatibility
aliases, but default brand, links, focus, and selection no longer use orange.
Embla does not import Web Awesome themes, components,
resets, or JavaScript.

Semantic utility classes establish context rather than painting arbitrary
elements. They expose quiet, normal, and loud fill/border/on pairs for their
variant, plus generic `--embla-color-fill`, `--embla-color-border`,
`--embla-color-on`, and hover/active aliases. For example:

```html
<section class="embla-success">
  <button style="background: var(--embla-color-fill-loud);
                 border: 1px solid var(--embla-color-border-loud);
                 color: var(--embla-color-on-loud)">
    Saved
  </button>
</section>
```

Nested utility classes override inherited contexts. Shadow hosts receive the
same custom properties across the Shadow DOM boundary. Consumers may override
variant pairs or component-specific `--embla-*` hooks without changing Embla
JavaScript.

The non-color foundation contract uses rem for font and spacing values, px for
border/radius/focus dimensions, ms for motion durations, and shadow strings for
elevation. The `--embla-space-*` scale uses 0.25rem increments from
`--embla-space-1` through `--embla-space-6`. Control sizes, typography,
borders/radii, shadows, motion, and focus rings have separate public names;
they are not tied to a theme or JavaScript controller.

Override foundations normally:

```css
:root {
  --embla-space-2: 0.625rem;
  --embla-radius-md: 0.5rem;
  --embla-motion-duration-fast: 100ms;
  --embla-font-sans: system-ui, sans-serif;
  --embla-font-heading: var(--embla-font-sans);
}
```

Component aliases keep precedence. For example,
`embla-button { --embla-button-gap: 1rem; }` overrides the button's shared
`--embla-space-2` fallback. If `tokens.css` is omitted, button CSS retains its
literal fallback values, so the control remains usable.

Typography defaults to native system fonts and makes no font-file requests.
Consumers that want a custom family own its loading and can override the public
tokens at document or subtree scope:

```css
@font-face {
  font-family: 'Consumer Sans';
  src: url('/assets/consumer-sans.woff2') format('woff2');
  font-display: swap;
}

:root {
  --embla-font-sans: 'Consumer Sans', system-ui, sans-serif;
  --embla-font-heading: 'Consumer Serif', Georgia, serif;
}

.marketing {
  --embla-font-sans: 'Consumer Serif', Georgia, serif;
  font-family: var(--embla-font-sans);
}
```

The existing `@thorbeck/embla/fonts.css` subpath remains as a deprecated
compatibility export, but it does not provide or load any font faces. Package
binaries from the previous default font distribution are not shipped. Removing
the compatibility subpath and any remaining migration shim is a later
major-release change.

A consumer can change the upstream brand hue or override the Embla semantic
role directly:

```html
<html class="wa-brand-purple">
  <body style="--embla-color-link: rgb(126, 42, 194)">
```

For a complete, inspectable token reference (including resolved light/dark
values and representative non-color examples), run Storybook and open the
`Foundations` stories from [stories/tokens.stories.ts](stories/tokens.stories.ts).
The canonical token contract is [src/styles/tokens.css](src/styles/tokens.css).

These entrypoints still do not establish an application theme. Consuming applications remain
responsible for their visual language and may replace the supplied styles.

When `tokens.css` is present, document schemes are CSS-native:

```html
<html data-theme="light">
  <!-- No data-theme follows prefers-color-scheme. -->
</html>
```

`data-theme="light"` and `data-theme="dark"` remain supported explicit
selectors. With no `data-theme`, the document follows the operating-system
preference and updates without JavaScript. A subtree can use the same selector
for a local scheme:

```html
<section data-theme="dark">
  <article data-theme="light">Scoped light theme</article>
</section>
```

Consumers may also set `color-scheme: light` or `color-scheme: dark`
directly. Custom properties cascade normally through document, subtree,
element, and Shadow DOM boundaries. Override primitives, semantic roles, or
public `--embla-*` component hooks rather than introducing a second token
system. Package component aliases are fallbacks; an element or ancestor
override for a public component property reaches the rendered control.

Importing `reset.css` does not replace an explicit scheme. The reset and all
other Embla CSS entrypoints remain optional and independently importable.
Preference persistence, initial selection before first paint, theme controls,
and application-wide presentation remain consumer-owned.
To allow native controls and the browser itself to choose before application
CSS loads, an optional early head hint is:

```html
<meta name="color-scheme" content="light dark">
```

`EmblaButton` exposes `--embla-button-background`,
`--embla-button-background-hover`, `--embla-button-border-color`,
`--embla-button-background-active`, `--embla-button-border-color-hover`,
`--embla-button-border-color-active`, `--embla-button-color`,
`--embla-button-color-hover`, `--embla-button-color-active`,
`--embla-button-gap`, `--embla-button-padding`,
`--embla-button-border-radius`, `--embla-button-border-width`,
`--embla-button-font-size`, `--embla-button-font-weight`,
`--embla-button-line-height`, `--embla-button-transition`,
`--embla-button-focus-color`, `--embla-button-focus-width`,
`--embla-button-focus-offset`, `--embla-button-disabled-background`,
`--embla-button-disabled-border-color`, `--embla-button-disabled-color`,
`--embla-button-disabled-opacity`, `--embla-button-loading-background`,
`--embla-button-loading-border-color`, and `--embla-button-loading-color`.
Button width and height, content spacing, size, pill state, appearances,
decorations, and loading layout also use the shared
`--embla-size-control-*`, `--embla-space-*`, `--embla-radius-*`,
`--embla-text-*`, `--embla-border-*`, `--embla-shadow-*`, and
`--embla-motion-*` foundations.

### Built-in Components

Embla exports `EmblaButton`, registered as `<embla-button>`.
Register it explicitly like any other Embla component:

```ts
import { EmblaButton, embla } from '@thorbeck/embla';

embla.register(EmblaButton);
```

Its public attributes are `variant` (`neutral`, `brand`, `success`, `warning`,
or `danger`), `appearance` (`accent`, `filled`, `filled-outlined`, `outlined`,
or `plain`), `size` (`xs`, `s`, `m`, `l`, or `xl`), `pill`, `disabled`,
`loading`, `href`, `target`, `rel`, `download`, `with-caret`, `label`, and
ARIA labeling attributes. Use the default slot for the label, `start` and `end`
for decorations, and `part="button"`, `label`, `start`, `end`, `caret`, and
`spinner` for styling. Variant and appearance are independent; invalid or
missing values default to neutral, accent, and medium size. Missing variants
instead inherit the nearest `.embla-*` semantic context; remove the attribute
to resume inheritance, while an explicit valid variant overrides it and an
invalid value normalizes to neutral.
Buttons size to their content by default. Set `width: 100%` on the host for
a full-width button, or use `--embla-button-width` for a specific width.

```html
<embla-button variant="brand" appearance="accent">Save</embla-button>
<embla-button variant="neutral" appearance="outlined" pill>Filter</embla-button>
<embla-button href="/settings" target="_blank">
  <embla-icon slot="start" name="settings"></embla-icon>
  Settings
</embla-button>
```

For icon-only content, provide an explicit accessible name. A lone
`embla-icon`, SVG or image is detected as icon-only; arbitrary wrapped text
is retained as labeled content. Decorative icons use `decorative` and do not
pollute the accessible name:

```html
<embla-button label="Search" appearance="outlined">
  <embla-icon slot="start" name="search" decorative></embla-icon>
</embla-button>

<embla-icon name="settings" label="Settings"></embla-icon>
<embla-icon name="check" decorative></embla-icon>
```

Dynamic slotted text and label attributes update the native control's accessible
name. `aria-label`, `aria-labelledby`, and `aria-describedby` can also be used
on `embla-button`; loading preserves the label and visual dimensions.

Use `EmblaButton` and `EmblaIcon` composition for icon actions. The former
`EmblaIconButton` compatibility adapter is removed in the major release; replace
its icon and label attributes with a decorative `EmblaIcon` in the button's
`start` slot and an explicit button `label` or textual label:

```html
<embla-button label="Save" variant="brand">
  <embla-icon slot="start" name="save" decorative></embla-icon>
  Save
</embla-button>
```

Prefer native HTML for form controls. Import Embla's optional button stylesheet.
Native buttons compose the same semantic variant, appearance, size, and pill
classes without requiring a base class; anchors remain opt-in with
`a.embla-button`:

```html
<form>
  <input name="name" required>
  <button class="embla-brand embla-accent embla-size-l" type="submit">Save</button>
  <button class="embla-brand embla-outlined embla-size-l" type="reset">Reset</button>
</form>

<button class="embla-brand embla-filled-outlined embla-size-l embla-pill">
  Action
</button>
<a class="embla-button embla-brand embla-outlined" href="/settings">Settings</a>
```

```ts
import '@thorbeck/embla/tokens.css';
import '@thorbeck/embla/button.css';
```

Native `<button>` elements provide form association, validation, reset,
keyboard activation, disabled state, and accessible names directly. The
`<embla-button>` wrapper does not claim submit/reset form association; use native
buttons for those actions.

Legacy `primary`/`secondary`/`tertiary` variants and the old
`embla-button--*` modifier family are removed. Migrate `primary` to
`variant="brand" appearance="accent"`, `secondary` to
`variant="brand" appearance="outlined"`, and `tertiary` to
`variant="brand" appearance="plain"`. Native buttons use `embla-brand` plus
`embla-accent`, `embla-outlined`, or `embla-plain`; change size modifiers such
as `embla-button--l` to `embla-size-l`, and `embla-button--pill` to
`embla-pill`. A plain `embla-button--brand` maps to `embla-brand` with the
desired appearance class.
Obsolete action-primary, action-secondary, and action-tertiary names and the
old action-state aliases are removed; danger, feedback, disabled, and loading
roles remain independent.

Embla also exports `EmblaIcon`, registered as `<embla-icon>`. It does not ship a
fixed icon catalog. A Vite application can build a lean registry of outline and
filled Tabler icons:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { emblaIconPlugin } from '@thorbeck/embla/vite';

export default defineConfig({
  plugins: [
    emblaIconPlugin({
      icons: ['home', 'heart', 'heart-filled', 'search', 'settings'],
    }),
  ],
});
```

The plugin can also discover static `<embla-icon name="...">` usages. Install
and register the generated registry in application entry code:

```ts
import { EmblaIcon, embla, setIconRegistry } from '@thorbeck/embla';
import { iconRegistry } from 'virtual:embla-icons';

setIconRegistry(iconRegistry);
embla.register(EmblaIcon);
```

Use the base name for an outline icon and append `-filled` for a filled variant,
such as `<embla-icon name="heart-filled" label="Favorite"></embla-icon>`.
Not every Tabler icon has a filled variant. Only discovered or explicitly listed
icons are included; dynamic names should be added through the plugin's `icons`
option. Unknown names render the existing missing-icon state. Filled icons use
the current color and do not use `stroke-width`. Custom registries can mark an
icon as filled with `style: 'filled'` on its `IconData`; entries without a style
retain outline rendering.

Use `label="Description"` when an icon communicates meaningful standalone
content. Use `decorative` when adjacent text or an `embla-button` accessible
name already communicates the same meaning. The registry key is not an
accessible label.

### Embla in AI instructions

For consistent component generation in consuming repositories, add:

```md
Components using Embla must follow
`node_modules/@thorbeck/embla/COMPONENT_AUTHORING.md`.
```

## Router

A lightweight, framework-agnostic client-side router built with web components and shadow DOM.

### Features

- **History API Routing** — Clean URLs without hashbangs (`/about` instead of `#/about`)
- **Dynamic Route Parameters** — Patterns like `/article/:id`
- **Shadow DOM Encapsulation** — Reusable component internals are encapsulated
- **Declarative API** — Define routes with HTML elements
- **SPA Navigation** — Client-side routing without page reloads
- **Static Site Friendly** — Works with GitHub Pages and other static hosts

### Components

Router classes follow explicit registration like other Embla components. In
the application's entrypoint:

```ts
import {
  embla,
  EmblaLink,
  EmblaRoute,
  EmblaRouter,
} from '@thorbeck/embla';

[EmblaRouter, EmblaRoute, EmblaLink].forEach((component) => {
  embla.register(component);
});
```

#### `<embla-router>`

The main router container. All `<embla-route>` elements go inside it.

**Events:**
- `route-change` — Fired when the route changes
  ```typescript
  router.addEventListener('route-change', (event: CustomEvent) => {
    console.log('New path:', event.detail.path);
    console.log('Params:', event.detail.params);
  });
  ```

#### `<embla-route>`

Defines a route configuration. Must be a child of `<embla-router>`.

| Attribute | Type | Description |
|-----------|------|-------------|
| `path` | string | URL pattern, e.g. `/about` or `/article/:id` |
| `component` | string | Custom element tag name to render |
| `title` | string | Document title to set when active |
| `base` | boolean | Mark as the route for `/` |
| `notfound` | boolean | Mark as the 404 fallback route |

#### `<embla-link>`

A navigation link that uses client-side routing (no page reload).

| Attribute | Type | Description |
|-----------|------|-------------|
| `href` | string | Path to navigate to |
| `replace` | boolean | Use `replaceState` instead of `pushState` |

### Storybook Router Examples

Router usage examples and interactive scenarios are available in [stories/router.stories.ts](stories/router.stories.ts).

### Route Patterns

```html
<!-- Base route for the root URL -->
<embla-route base component="page-home" title="Home"></embla-route>

<!-- Static route -->
<embla-route path="/about" component="page-about" title="About"></embla-route>

<!-- Dynamic segment — param passed to component as attribute -->
<embla-route path="/article/:id" component="page-article" title="Article"></embla-route>

<!-- 404 fallback -->
<embla-route component="page-notfound" title="Not Found" notfound></embla-route>
```

Dynamic parameters are passed to the rendered component as attributes:

```typescript
// URL: /article/123  →  <page-article id="123"></page-article>
class PageArticle extends HTMLElement {
  static get observedAttributes() { return ['id']; }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) this.render();
  }
}
```

See [stories/router.stories.ts](stories/router.stories.ts) for a dynamic route example.

### Programmatic Navigation

```typescript
window.dispatchEvent(
  new CustomEvent('embla:navigate', {
    detail: { path: '/about', replace: false },
    bubbles: true,
    composed: true
  })
);

// Or via the router element directly:
const router = document.querySelector('embla-router');
router.navigate('/about');
router.navigate('/article/123');
router.navigate('/home', true); // true = replaceState
```

### GitHub Pages Setup

GitHub Pages redirects unknown paths to `404.html`. Add a `404.html` that preserves the path:

```html
<!DOCTYPE html>
<html>
<head>
  <script>
    const segments = window.location.pathname.slice(1).split('/').filter(Boolean);
    const redirect = segments.length ? '/?p=/' + segments.join('/') : '/';
    window.location.replace(window.location.origin + redirect + window.location.search + window.location.hash);
  </script>
</head>
<body></body>
</html>
```

Then restore the path in `index.html` `<head>`:

```html
<script>
  (function() {
    const q = window.location.search;
    if (q.startsWith('?p=')) window.history.replaceState({}, '', q.slice(3) + window.location.hash);
  })();
</script>
```

### TypeScript Types

```typescript
import type { RouteParams, RouteContext, RouteConfig } from '@thorbeck/embla';
```

Rendered route components receive `params`, `query`, and `path` properties as
the exported `RouteContext` shape. Dynamic parameters are also mirrored to
attributes for declarative web-component use.

JSX types for router components are included automatically:

```tsx
<embla-router>
  <embla-route path="/test" component="page-test" title="Test" />
  <embla-link href="/test">Go to Test</embla-link>
</embla-router>
```

### Limitations

- No nested routing
- No route guards (beforeEnter/beforeLeave)
- No lazy-loaded components — all must be registered upfront
- Current browser target: latest stable Chromium, Firefox, and Safari

## Local Development with npm Workspaces

For local development where changes in Embla immediately reflect in consuming projects:

1. Create a workspace root `package.json`:

```json
{
  "private": true,
  "workspaces": ["embla", "your-project"]
}
```

2. Install dependencies at workspace root:

```bash
npm install
```

3. Add Embla as a dependency in your project:

```json
{
  "dependencies": {
    "@thorbeck/embla": "*"
  }
}
```

4. Build Embla in watch mode:

```bash
cd embla
npm run dev
```

Changes in Embla will automatically rebuild and be available in your consuming project.

## Storybook

Run Storybook locally to develop and preview components:

```bash
npm run storybook
```

Create a production Storybook build:

```bash
npm run build-storybook
```

Run repository checks in a separate command:

```bash
npm run check
```

`npm run check` runs lint, unit tests, consumer and package checks, and a
production Storybook build.

Run the lint layer without modifying files:

```bash
npm run lint
```

Apply available lint fixes locally:

```bash
npm run lint:fix
```

The lint configuration uses ESLint flat-config conventions and
`typescript-eslint`. It applies recommended correctness checks, selected
type-aware promise checks, browser globals to source and Storybook code, and
Node globals to scripts and tooling. It does not add formatting or CSS linting.

## Testing

Run the fast simulated-DOM suite with Happy DOM:

```bash
npm run test
```

Run focused native-browser component tests:

```bash
npx playwright install --with-deps chromium firefox webkit
npm run test:browser
```

Use Happy DOM for fast state and component rendering tests that do not require
native browser APIs. Use Vitest Browser Mode for real Shadow DOM, adopted stylesheets, slotted
content, keyboard focus, custom-element lifecycle, and interaction behavior.
The browser suite covers Chromium, Firefox, and Playwright WebKit. Playwright
WebKit verifies the WebKit engine but is not a substitute for manual testing in
a released stable Safari.

Run the standalone Lean 4 button proof project:

```bash
npm run verify:proofs
```

The pinned project and walkthrough are documented in
[proofs/README.md](proofs/README.md). The proof establishes properties of the
Lean model, not automatically the TypeScript implementation or browser behavior;
Vitest conformance tests connect the model and implementation pragmatically.

## Storybook on GitHub Pages

Storybook is deployed from `main` via [.github/workflows/storybook-pages.yml](.github/workflows/storybook-pages.yml).

- The workflow builds Storybook and publishes `storybook-static` to GitHub Pages.
- The repository GitHub Pages base path is injected with `STORYBOOK_BASE_PATH=/embla/` during CI builds.

## Architecture

- **Target:** ES2020; latest stable Chromium, Firefox, and Safari
- **Module Format:** ESM only
- **Build Tool:** Vite 7.x
- **TypeScript:** 5.9+ with strict mode
- **Runtime dependencies:** None
- **Compatibility support:** Consumer-owned polyfills and fallbacks; no Embla compatibility subsystem

## Browser Support

Embla targets latest stable Chromium, Firefox, and Safari. No older-browser or
legacy-engine version promise is maintained. This target is the basis for
foundation development and real-browser testing; it is not a promise that every
emerging enhancement works uniformly across all three engines or releases.

Embla uses native Web APIs, including:
- Custom Elements v1
- Shadow DOM v1
- Constructable Stylesheets
- ES2020+ features

Features are divided into foundations and optional enhancements. Foundational
requirements must support essential interaction, accessibility, and form
semantics in supported scenarios. Optional enhancements may degrade gracefully
where practical. Embla does not silently break native semantics or promise
unsupported functionality or identical rendering.

Adopting a feature that would change this browser support contract requires a
documented tradeoff and an explicit decision. New features must be relevant to
Embla, reduce complexity or provide meaningful value, preserve native semantics,
use feature detection when necessary, record known limitations, and receive
proportionate real-browser testing.

Vitest Browser Mode and CI run Chromium and Firefox in Linux environments and
Playwright WebKit as a separate engine check. Safari-specific behavior, notably
platform accessibility and rendering differences, receives manual verification
in an actual released Safari before a major release can be declared ready.

For the dated native-first feature inventory and adoption backlog, see
[the web-platform adoption audit](docs/web-platform-audit.md).

## Major-release migration guide

The major release is an explicit breaking migration. Read this section together
with [COMPONENT_AUTHORING.md](COMPONENT_AUTHORING.md) and the token reference in
[src/styles/tokens.css](src/styles/tokens.css).

| Previous or discovered migration | Current contract |
| --- | --- |
| `<embla-grid>` and `<embla-stack>` tags | Remove layout tags. Apply `.embla-grid` or `.embla-stack` to semantic native elements or ordinary custom elements. |
| Layout `responsive` / `equal` attributes | Use `.embla-grid-responsive` and `.embla-stack-equal` classes. |
| `EmblaIconButton` / `IconButtonHTMLAttributes` | Removed. Compose `EmblaButton` with `EmblaIcon` in the `start` or `end` slot and provide an explicit label. |
| Obsolete action tokens such as primary/secondary/tertiary | Use semantic `neutral`, `brand`, `success`, `warning`, and `danger` contexts and their paired fill/border/on aliases. |
| Independent visual or layout CSS assumptions | Import `tokens.css` for any Embla-styled component. Reset, layout, surface, form, button, and component CSS remain optional and independently importable. |
| Stale browser minimum or WebKit-as-Safari claims | Treat latest stable Chromium, Firefox, and Safari as the policy; record WebKit and actual-Safari verification separately. |

Layout examples and component API changes do not introduce JavaScript layout
roles or a runtime layout framework. Native semantics remain consumer-owned.

Importing a package component does not register it. Register package and
application components once in the application entrypoint:

```ts
import { EmblaButton, embla } from '@thorbeck/embla';

embla.register(EmblaButton);
```

Variant inheritance follows the nearest semantic context. A valid explicit
`variant` overrides it, neutral is the default, and removing the attribute
resumes inherited behavior.

### Component adoption checklist

Before a future component is adopted into Embla:

- [ ] A native HTML element or existing primitive cannot meet the behavior and accessibility need.
- [ ] The feature is relevant to Embla and reduces complexity or provides meaningful value.
- [ ] Native semantics and behavior remain authoritative; nonessential appearance or capabilities may degrade gracefully.
- [ ] Any capability-dependent behavior is feature-detected when necessary and has documented known limitations.
- [ ] The upstream API and behavior are documented and reference/adaptation source is licensed appropriately.
- [ ] Public tags, attributes, slots, parts, properties, events, and JSX types use the Embla contract.
- [ ] Semantic variants and shared size, typography, border, radius, shadow, focus, motion, and form tokens are reused.
- [ ] Keyboard, focus, disabled/loading, native form behavior, accessible name/description, and reduced/forced-color behavior are verified.
- [ ] Lifecycle and registration work explicitly and without hidden dependency registration.
- [ ] Chromium, Firefox, WebKit, and any relevant actual-Safari behavior is covered or its limitation is recorded.
- [ ] Any consumer-owned compatibility requirement is kept outside Embla; no polyfill or compatibility subsystem is introduced solely for wider coverage.
- [ ] Baseline status is considered informative rather than an automatic adoption gate.
- [ ] README, Storybook, consumer fixtures, unit/browser tests, package smoke checks, and provenance notices are updated.

### Provenance and licensing

Embla retains the pinned Web Awesome 3.16.0 Shoelace palette as a local CSS
reference. It does not ship Web Awesome components, themes, Lit, JavaScript,
or runtime assets. Upstream Core material may be adapted only under its
applicable license and must retain source/modification and notice information.
Embla's own ISC license is separate from the vendored
`src/styles/color/LICENSE-SHOELACE.md` notice, which is included in the package.

## Releasing

Run `npm install` after cloning to install the pre-commit hook. It increments the
patch version and stages both package files on each local commit. Stage or
discard all changes to those files before committing, so the hook cannot include
unstaged changes. For a minor or major release, run `npm run release:minor` or
`npm run release:major` and stage both package files; the hook preserves the
explicit version.

Installation does not overwrite an existing pre-commit hook. If you already
have one, add `node scripts/bump-version.mjs` to it instead.

The hook is local and can be bypassed, and GitHub-created commits do not run it.
Ensure the version in the commit merged to `main` is newer than the published
version. Concurrent branches can choose the same version; resolve package file
conflicts and bump again as needed. The workflow does not select an unpublished
version automatically.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers) through GitHub Actions OIDC, so no long-lived npm token is required. A package administrator must configure `@thorbeck/embla` in npm package settings with:

- GitHub organization or user: `thorbeck`
- Repository: `embla`
- Workflow filename: `publish.yml`
- Environment name: leave unset
- Allowed action: direct `npm publish`

The workflow verifies and publishes the committed version on pushes to `main`,
then creates `vX.Y.Z`. It skips publishing if that version is already on npm.
Before verification, it installs Chromium, Firefox, and WebKit with their system
dependencies for the native-browser tests.

If publishing fails:

1. Fix the workflow or package problem on a branch and open a PR as usual.
2. If the target version was not published, rerun the workflow for that commit
   or merge the fix with a new version.
3. Confirm that the successful run created the matching Git tag.

Trusted publishing requires npm 11.5.1 or newer and npm's trusted publisher
settings for this repository. The workflow verifies that requirement before
publishing. Do not add an `NPM_TOKEN` fallback.

## License

ISC
