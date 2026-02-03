# Embla - GitHub Copilot Instructions

## Project Overview
Functional web component library providing JSX factory and utilities for building native web components. **Zero styling, purely functional.**

## Core Technology Stack
- **Build Tool:** Vite 7.x (library mode)
- **Language:** TypeScript + TSX (strict mode, ES2020 target)
- **Output:** ESM bundle with TypeScript declarations
- **Browser Support:** Modern browsers only (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
  - No polyfills or fallbacks for older browsers
  - Use modern Web APIs freely (Constructable Stylesheets, ES2020+ features, etc.)
  - No transpilation beyond TypeScript to JavaScript

## Philosophy

### ✅ What Embla IS
- Custom JSX factory (`h`, `Fragment`) for TSX syntax
- TypeScript type definitions for JSX elements
- Zero runtime dependencies
- Example component patterns
- **Purely functional foundation**

### ❌ What Embla IS NOT
- A design system or UI library
- A styling solution (no CSS)
- A collection of pre-built components
- Framework-specific (no React, Vue, Angular, etc.)

## Architecture Decisions

### ✅ Always Include
- JSX factory functions (h, Fragment)
- TypeScript type definitions
- Example component patterns
- Utility functions for web component creation
- Zero runtime dependencies

### ❌ Never Include
- CSS files or styling
- Pre-built UI components with visual styling
- Framework dependencies (React, Vue, Lit, Stencil, etc.)
- CSS preprocessors (Sass, Less, Stylus)
- Design tokens, themes, or visual opinions

## File Structure
```
embla/
  src/
    jsx-factory.ts           # Custom JSX factory (h, Fragment)
    jsx.d.ts                 # TypeScript JSX type definitions
    index.ts                 # Public API exports
    example-component.tsx    # Example pattern (no styling)
  dist/                      # Build output (gitignored)
    embla.js                 # ESM bundle
    *.d.ts                   # Type declarations
  package.json               # Library configuration (ESM, exports)
  tsconfig.json              # TypeScript library build config
  vite.config.ts             # Vite library mode config
```

## Component Pattern (For Consuming Projects)

Components built with Embla should follow this pattern:

```tsx
import { h } from 'embla';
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
    
    const value = this.getAttribute('attribute-name') || 'default';
    
    // Clear shadow root
    this.shadowRoot.innerHTML = '';
    
    // Adopt the shared stylesheet (styling happens in consuming project)
    this.shadowRoot.adoptedStyleSheets = [sheet];
    
    const contentEl = (
      <div className="my-component">
        <p>{value}</p>
        <slot></slot>
      </div>
    );
    
    // Append to shadow root
    this.shadowRoot.appendChild(contentEl);
  }
  
  static get observedAttributes() {
    return ['attribute-name'];
  }
  
  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }
}

customElements.define('my-component', MyComponent);
```

**Note:** Styling (CSS Modules, Constructable Stylesheets) is handled by the consuming project, not Embla.

## Development Commands
- `npm run dev` - Build in watch mode
- `npm run build` - Type check + production build
- `npm run preview` - Preview build

## Library Distribution
- **Not published to npm** - GitHub repository only
- Consumed via npm workspaces for local development
- Install via: `npm install github:thorbeck/embla`

## Important Context
- This is a **functional library** with zero styling
- Priority is providing tools, not visual components
- Consuming projects (like abytegray) handle all CSS/styling
- Keep implementation simple and standards-based
- Shadow DOM and web component APIs are the focus
