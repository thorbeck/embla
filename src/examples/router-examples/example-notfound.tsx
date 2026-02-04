import { h } from '../../jsx-factory';
import { EmblaLink } from '../../router/link';

/**
 * Example 404 Not Found page component
 * 
 * Demonstrates:
 * - Fallback route handling (notfound attribute on embla-route)
 * - Error page pattern
 */
export class ExampleNotFound extends HTMLElement {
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
        textAlign: 'center',
      }}>
        <h1 style={{ 
          fontSize: '6rem',
          margin: '2rem 0 1rem',
          color: '#e53e3e',
        }}>
          404
        </h1>
        
        <h2 style={{ 
          fontSize: '1.5rem',
          color: '#666',
          marginBottom: '1rem',
        }}>
          Page Not Found
        </h2>
        
        <p style={{ 
          fontSize: '1.1rem',
          color: '#888',
          marginBottom: '2rem',
        }}>
          The page you're looking for doesn't exist.
        </p>

        <embla-link 
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '1.1rem',
          }}
        >
          Go Home
        </embla-link>
      </div>
    );

    this.shadowRoot.appendChild(content);
  }
}

// Register the custom element
customElements.define('example-notfound', ExampleNotFound);
