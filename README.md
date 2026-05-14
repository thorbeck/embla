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

Patch versions are bumped automatically when changes to `src/**` are pushed to `main`. No manual steps needed.

For **minor** or **major** releases, run locally and push:

```bash
npm version minor -m "chore(release): v%s"   # or: major
git push origin main --follow-tags
```

The tag push triggers the publish workflow which builds and publishes to npm.

## License

ISC