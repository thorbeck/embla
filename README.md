# Embla

Functional web component library for building native web components with TypeScript and JSX.

## Philosophy

Embla is **purely functional** - it provides the foundation for building web components without any styling or visual opinions. It's not a design system or UI library; it's a toolkit for creating standards-based web components.

### What Embla Provides

- ✅ Custom JSX factory (`h`, `Fragment`) for TSX syntax
- ✅ TypeScript type definitions for JSX elements
- ✅ Zero runtime dependencies
- ✅ Example component pattern

### What Embla Does NOT Provide

- ❌ CSS or styling (handled by consuming projects)
- ❌ Pre-built UI components
- ❌ Design tokens or themes
- ❌ Framework abstractions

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

**That's it!** The JSX type definitions (`JSX.IntrinsicElements`, etc.) are automatically included via the `/// <reference path="./jsx.d.ts" />` in embla's `index.d.ts`, so TypeScript will understand your JSX/TSX syntax without any additional configuration or file copying.

### Creating a Web Component

```typescript
import { h } from '@thorbeck/embla';
import styles from './my-component.module.css?inline';

// Create stylesheet once, shared across all instances
const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class MyComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const title = this.getAttribute('title') || 'Default Title';

    // Clear shadow root
    this.shadowRoot.innerHTML = '';

    // Adopt shared stylesheet
    this.shadowRoot.adoptedStyleSheets = [sheet];

    // Render with TSX
    const content = (
      <div className="my-component">
        <h2>{title}</h2>
        <slot></slot>
      </div>
    );

    this.shadowRoot.appendChild(content);
  }

  static get observedAttributes() {
    return ['title'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }
}

customElements.define('my-component', MyComponent);
```

### Styling Components

Embla doesn't include CSS. Use CSS Modules with Vite's `?inline` suffix and Constructable Stylesheets:

```css
/* my-component.module.css */
.my-component {
  display: block;
  padding: 1rem;
}

.my-component h2 {
  color: var(--primary-color, #333);
}
```

```typescript
import styles from './my-component.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

// In render():
this.shadowRoot.adoptedStyleSheets = [sheet];
```

## Router

A lightweight, framework-agnostic client-side router built with web components and shadow DOM.

### Features

- **History API Routing** — Clean URLs without hashbangs (`/about` instead of `#/about`)
- **Dynamic Route Parameters** — Patterns like `/article/:id`
- **Shadow DOM Encapsulation** — Follows Embla's strict shadow DOM approach
- **Declarative API** — Define routes with HTML elements
- **SPA Navigation** — Client-side routing without page reloads
- **Static Site Friendly** — Works with GitHub Pages and other static hosts

### Components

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
- Modern browsers only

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
npm run test
```

## Storybook on GitHub Pages

Storybook is deployed from `main` via [.github/workflows/storybook-pages.yml](.github/workflows/storybook-pages.yml).

- The workflow builds Storybook and publishes `storybook-static` to GitHub Pages.
- The repository GitHub Pages base path is injected with `STORYBOOK_BASE_PATH=/embla/` during CI builds.

## Architecture

- **Target:** ES2020, modern browsers only (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Module Format:** ESM only
- **Build Tool:** Vite 7.x
- **TypeScript:** 5.9+ with strict mode
- **No polyfills** or legacy browser support

## Browser Support

Modern browsers only - uses native Web Components APIs without fallbacks:
- Custom Elements v1
- Shadow DOM v1
- Constructable Stylesheets
- ES2020+ features

## Releasing

1. On your feature branch, bump the version — this updates `package.json` only (no commit, no tag):

   ```bash
   npm run release:patch   # or: release:minor, release:major
   ```

2. Commit the version change and open a PR as normal:

   ```bash
   git commit -am "chore: bump version to v1.2.1"
   ```

3. After the PR is merged, tag and publish:

   ```bash
   npm run release:tag
   ```

   This automatically checks out `main`, pulls the latest, creates the git tag, and pushes it. The publish workflow triggers on the tag and publishes to npm.

## License

ISC