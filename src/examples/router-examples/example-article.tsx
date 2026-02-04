import { h } from '../../jsx-factory';
import { EmblaLink } from '../../router/link';

/**
 * Example article page component with dynamic routing
 * 
 * Demonstrates:
 * - Dynamic route parameters (receives :id from route)
 * - observedAttributes for reactivity to route changes
 * - attributeChangedCallback for re-rendering on navigation
 * - How route params become component attributes
 */
export class ExampleArticle extends HTMLElement {
  private articleData: Record<string, { title: string; content: string[] }> = {
    'getting-started': {
      title: 'Getting Started with Embla',
      content: [
        'Embla is a lightweight library for building web components with JSX syntax.',
        'It provides a custom JSX factory that transforms JSX into DOM elements, making it easy to write declarative UI code.',
        'The library also includes a built-in router for single-page applications.',
      ],
    },
    'routing-guide': {
      title: 'Routing Guide',
      content: [
        'The Embla router is based on web standards and uses the History API for clean URLs.',
        'Routes are defined declaratively using the <embla-route> component.',
        'Route parameters are automatically extracted and passed as attributes to your components.',
      ],
    },
    'advanced-patterns': {
      title: 'Advanced Patterns',
      content: [
        'Shadow DOM provides strong encapsulation for your components.',
        'Use Constructable Stylesheets for efficient styling across multiple instances.',
        'CSS Modules with the ?inline suffix work great with shadow DOM.',
      ],
    },
    'styling-components': {
      title: 'Styling Components',
      content: [
        'Shadow DOM components require their own styling since global styles do not penetrate the shadow boundary.',
        'Constructable Stylesheets are the most efficient way to style shadow DOM components.',
        'CSS Modules provide scoped styling that works well with web components.',
      ],
    },
    'state-management': {
      title: 'State Management',
      content: [
        'Web components can manage internal state using class properties.',
        'For shared state, consider using custom events or a simple pub/sub system.',
        'Attributes should be used for external configuration, not internal state.',
      ],
    },
  };

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    // Get the article ID from the route parameter (passed as attribute)
    const articleId = this.getAttribute('id') || 'unknown';
    const article = this.articleData[articleId];

    this.shadowRoot.innerHTML = '';

    const content = article ? (
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <nav style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
          <embla-link href="/" style={{ color: '#667eea', textDecoration: 'none' }}>
            ← Home
          </embla-link>
          <span style={{ color: '#ccc' }}>|</span>
          <embla-link href="/articles" style={{ color: '#667eea', textDecoration: 'none' }}>
            All Articles
          </embla-link>
        </nav>

        <article>
          <h1 style={{ color: '#667eea', marginBottom: '1.5rem' }}>
            {article.title}
          </h1>

          <div style={{ 
            padding: '1rem',
            background: '#f0f4ff',
            borderRadius: '4px',
            marginBottom: '2rem',
            fontSize: '0.9rem',
            color: '#555',
          }}>
            <strong>Route Parameter:</strong> <code style={{ 
              background: 'white',
              padding: '0.2rem 0.5rem',
              borderRadius: '3px',
              fontFamily: 'monospace',
            }}>id="{articleId}"</code>
          </div>

          {article.content.map(paragraph => (
            <p style={{
              lineHeight: '1.7',
              color: '#333',
              marginBottom: '1rem',
            }}>
              {paragraph}
            </p>
          ))}
        </article>
      </div>
    ) : (
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <nav style={{ marginBottom: '2rem' }}>
          <embla-link href="/" style={{ color: '#667eea', textDecoration: 'none' }}>
            ← Back to Home
          </embla-link>
        </nav>

        <h1 style={{ color: '#e53e3e' }}>Article Not Found</h1>
        <p style={{ color: '#666' }}>
          The article with ID "<strong>{articleId}</strong>" doesn't exist.
        </p>
        <embla-link href="/articles" style={{ color: '#667eea', textDecoration: 'none' }}>
          View all articles →
        </embla-link>
      </div>
    );

    this.shadowRoot.appendChild(content);
  }

  // Critical for dynamic routing: observe the route parameter attribute
  static get observedAttributes() {
    return ['id'];
  }

  // Re-render when the route parameter changes (e.g., navigating from one article to another)
  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }
}

// Register the custom element
customElements.define('example-article', ExampleArticle);
