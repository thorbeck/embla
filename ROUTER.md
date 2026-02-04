# Embla Router

A lightweight, framework-agnostic router built with web components and shadow DOM. Perfect for modern single-page applications (SPAs) using the History API.

## Features

- ✨ **History API Routing** - Clean URLs without hashbangs (`/about` instead of `#/about`)
- 🎯 **Dynamic Route Parameters** - Support for patterns like `/article/:id`
- 📦 **Shadow DOM Encapsulation** - Follows Embla's strict shadow DOM approach
- 🔗 **Declarative API** - Define routes using HTML elements
- 🚀 **Component Rendering** - Render actual web components, not just HTML strings
- 🎨 **Framework Agnostic** - Pure web standards, no framework dependencies
- 📱 **SPA Navigation** - Client-side routing without page reloads
- 🌐 **Static Site Friendly** - Works with GitHub Pages and other static hosts

## Installation

The router is included in the Embla package:

```bash
npm install embla
```

## Quick Start

### 1. Set up your HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>My App</title>
  <script>
    // GitHub Pages SPA support: restore path from query parameter
    (function() {
      const query = window.location.search;
      if (query.startsWith('?p=')) {
        const path = query.slice(3);
        window.history.replaceState({}, '', path + window.location.hash);
      }
    })();
  </script>
</head>
<body>
  <embla-router>
    <!-- Base route (home) -->
    <embla-route path="/" component="page-home" title="Home" base></embla-route>
    
    <!-- Static routes -->
    <embla-route path="/about" component="page-about" title="About"></embla-route>
    
    <!-- Dynamic routes -->
    <embla-route path="/article/:id" component="page-article" title="Article"></embla-route>
    
    <!-- 404 fallback -->
    <embla-route component="page-notfound" title="Not Found" notfound></embla-route>
  </embla-router>

  <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

### 2. Create Page Components

```typescript
import { h } from 'embla';

class HomePage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const content = (
      <div>
        <h1>Home Page</h1>
        <nav>
          <embla-link href="/about">About</embla-link>
          <embla-link href="/article/123">Article 123</embla-link>
        </nav>
      </div>
    );

    this.shadowRoot!.appendChild(content);
  }
}

customElements.define('page-home', HomePage);
```

### 3. Handle Dynamic Route Parameters

```typescript
import { h } from 'embla';

class ArticlePage extends HTMLElement {
  static get observedAttributes() {
    return ['id']; // Route params are passed as attributes
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const articleId = this.getAttribute('id') || 'unknown';
    
    const content = (
      <div>
        <h1>Article {articleId}</h1>
        <p>Viewing article with ID: {articleId}</p>
        <embla-link href="/articles">Back to Articles</embla-link>
      </div>
    );

    this.shadowRoot!.innerHTML = '';
    this.shadowRoot!.appendChild(content);
  }
}

customElements.define('page-article', ArticlePage);
```

### 4. Import in Your Main File

```typescript
// src/main.ts
import 'embla'; // This registers all router components

// Import your page components
import './pages/home.tsx';
import './pages/about.tsx';
import './pages/article.tsx';
import './pages/notfound.tsx';
```

## Components

### `<embla-router>`

The main router container. Place all `<embla-route>` elements inside it.

**Attributes:** None

**Events:**
- `route-change` - Fired when the route changes
  ```typescript
  router.addEventListener('route-change', (event: CustomEvent) => {
    console.log('New path:', event.detail.path);
    console.log('Params:', event.detail.params);
  });
  ```

### `<embla-route>`

Defines a route configuration. Must be a child of `<embla-router>`.

**Attributes:**
- `path` (string) - The URL pattern (e.g., `/about` or `/article/:id`)
- `component` (string) - The custom element tag name to render
- `title` (string, optional) - Document title to set when this route is active
- `base` (boolean) - Mark as the base/home route (typically `path="/"`)
- `notfound` (boolean) - Mark as the 404 fallback route

**Example:**
```html
<embla-route 
  path="/article/:id" 
  component="page-article" 
  title="Article">
</embla-route>
```

### `<embla-link>`

A navigation link that uses client-side routing (no page reload).

**Attributes:**
- `href` (string) - The path to navigate to
- `replace` (boolean) - Use `replaceState` instead of `pushState`

**Example:**
```html
<embla-link href="/about">About Us</embla-link>
<embla-link href="/" replace>Reset to Home</embla-link>
```

**Usage in TSX:**
```typescript
<embla-link href="/contact">Contact</embla-link>
```

## Route Patterns

### Static Routes

Simple, exact-match routes:

```html
<embla-route path="/about" component="page-about"></embla-route>
<embla-route path="/contact" component="page-contact"></embla-route>
```

### Dynamic Segments

Capture values from the URL:

```html
<embla-route path="/user/:username" component="page-user"></embla-route>
<embla-route path="/article/:id" component="page-article"></embla-route>
<embla-route path="/blog/:year/:month/:slug" component="page-blog-post"></embla-route>
```

Parameters are passed to the component as attributes:

```typescript
// URL: /article/123
// Component receives: <page-article id="123"></page-article>
```

### Base Route

The default route when visiting the root:

```html
<embla-route path="/" component="page-home" base></embla-route>
```

### 404 Not Found

Catch-all for unmatched routes:

```html
<embla-route component="page-notfound" notfound></embla-route>
```

## GitHub Pages Setup

For static hosting on GitHub Pages, you need to handle client-side routing:

### 1. Create `404.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <script>
    // Redirect to index.html with path preserved
    const pathSegments = window.location.pathname.slice(1).split('/').filter(Boolean);
    const redirectPath = pathSegments.length > 0 
      ? '/?p=/' + pathSegments.join('/')
      : '/';
    
    window.location.replace(
      window.location.origin + redirectPath + window.location.search + window.location.hash
    );
  </script>
</head>
<body></body>
</html>
```

### 2. Add Script to `index.html`

In the `<head>` of your main `index.html`:

```html
<script>
  // Restore path from query parameter
  (function() {
    const query = window.location.search;
    if (query.startsWith('?p=')) {
      const path = query.slice(3);
      window.history.replaceState({}, '', path + window.location.hash);
    }
  })();
</script>
```

This ensures clean URLs work even after a page refresh.

## Programmatic Navigation

Navigate programmatically by dispatching a custom event:

```typescript
window.dispatchEvent(
  new CustomEvent('embla:navigate', {
    detail: { path: '/about', replace: false },
    bubbles: true,
    composed: true
  })
);
```

Or use the router's `navigate` method:

```typescript
const router = document.querySelector('embla-router');
router.navigate('/about');
router.navigate('/article/123', false); // false = pushState
router.navigate('/home', true);         // true = replaceState
```

## TypeScript Support

Full TypeScript definitions are included:

```typescript
import type { RouteParams, RouteContext, RouteConfig } from 'embla';

// Route parameters extracted from URL
const params: RouteParams = { id: '123', slug: 'hello-world' };

// Full route context
const context: RouteContext = {
  params: { id: '123' },
  query: new URLSearchParams('?search=test'),
  path: '/article/123'
};
```

JSX types for router components are also included:

```tsx
<embla-router>
  <embla-route path="/test" component="page-test" title="Test" />
  <embla-link href="/test">Go to Test</embla-link>
</embla-router>
```

## Best Practices

### 1. Use Observed Attributes for Route Params

Always declare route parameters in `observedAttributes`:

```typescript
class PageArticle extends HTMLElement {
  static get observedAttributes() {
    return ['id']; // Route param
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render(); // Re-render when param changes
    }
  }
}
```

### 2. Clear Shadow Root Before Rendering

Prevent duplicate content:

```typescript
render() {
  this.shadowRoot!.innerHTML = ''; // Clear first
  this.shadowRoot!.appendChild(newContent);
}
```

### 3. Use `embla-link` for Internal Navigation

Instead of regular `<a>` tags:

```typescript
// ✅ Good - Client-side routing
<embla-link href="/about">About</embla-link>

// ❌ Bad - Full page reload
<a href="/about">About</a>
```

### 4. Handle Document Titles

Set titles for each route:

```html
<embla-route path="/about" component="page-about" title="About - My Site"></embla-route>
```

## Limitations

- **No nested routing** - Single-level routes only (for now)
- **No route guards** - No beforeEnter/beforeLeave hooks (yet)
- **No lazy loading** - All components must be registered upfront
- **Modern browsers only** - Requires native Web Components support

## Examples

See the `abytegray` project for a complete working example with:
- Home page
- About page
- Articles listing page
- Dynamic article detail page (with `:id` parameter)
- 404 not found page

## License

MIT
