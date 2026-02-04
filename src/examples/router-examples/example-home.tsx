import { h } from '../../jsx-factory';
import { EmblaLink } from '../../router/link';

/**
 * Example home page component for router demonstration
 * 
 * This is a simple static page that demonstrates:
 * - Basic routing with embla-router
 * - Using embla-link for client-side navigation
 * - Shadow DOM rendering
 */
export class ExampleHome extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.innerHTML = '';

    const content = (
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <h1 style={{ color: '#667eea', marginBottom: '1rem' }}>
          Welcome to Embla Router Examples
        </h1>
        
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#333' }}>
          This is a demonstration of the Embla router system. Explore the examples
          to see how routing works with web components.
        </p>

        <nav style={{ 
          margin: '2rem 0',
          padding: '1.5rem',
          background: '#f5f5f5',
          borderRadius: '8px',
        }}>
          <h2 style={{ marginTop: '0', fontSize: '1.2rem', color: '#555' }}>Navigation</h2>
          <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
            <li style={{ marginBottom: '0.75rem' }}>
              <embla-link href="/articles" style={{ 
                color: '#667eea',
                textDecoration: 'none',
                fontSize: '1.1rem',
              }}>
                View Articles →
              </embla-link>
            </li>
            <li style={{ marginBottom: '0.75rem' }}>
              <embla-link href="/article/getting-started" style={{
                color: '#667eea',
                textDecoration: 'none',
                fontSize: '1.1rem',
              }}>
                Getting Started Article →
              </embla-link>
            </li>
            <li>
              <embla-link href="/article/advanced-patterns" style={{
                color: '#667eea',
                textDecoration: 'none',
                fontSize: '1.1rem',
              }}>
                Advanced Patterns Article →
              </embla-link>
            </li>
          </ul>
        </nav>

        <div style={{ 
          marginTop: '2rem',
          padding: '1rem',
          background: '#e3f2fd',
          borderLeft: '4px solid #2196f3',
          borderRadius: '4px',
        }}>
          <strong>Note:</strong> Click the links above to navigate without page reloads.
          The browser's back/forward buttons will work correctly.
        </div>
      </div>
    );

    this.shadowRoot.appendChild(content);
  }
}

// Register the custom element
customElements.define('example-home', ExampleHome);
