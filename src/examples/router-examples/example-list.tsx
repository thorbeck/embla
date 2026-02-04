import { h } from '../../jsx-factory';
import { EmblaLink } from '../../router/link';

/**
 * Example article list page component
 * 
 * Demonstrates:
 * - Static routing to a list page
 * - Multiple embla-link components
 * - Linking to dynamic routes with parameters
 */
export class ExampleList extends HTMLElement {
  private articles = [
    { id: 'getting-started', title: 'Getting Started with Embla', excerpt: 'Learn the basics of building web components with Embla' },
    { id: 'routing-guide', title: 'Routing Guide', excerpt: 'Deep dive into the Embla router system' },
    { id: 'advanced-patterns', title: 'Advanced Patterns', excerpt: 'Advanced techniques for building complex applications' },
    { id: 'styling-components', title: 'Styling Components', excerpt: 'Best practices for styling shadow DOM components' },
    { id: 'state-management', title: 'State Management', excerpt: 'Managing state in web component applications' },
  ];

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
        <nav style={{ marginBottom: '2rem' }}>
          <embla-link href="/" style={{ color: '#667eea', textDecoration: 'none' }}>
            ← Back to Home
          </embla-link>
        </nav>

        <h1 style={{ color: '#667eea', marginBottom: '1.5rem' }}>
          Articles
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {this.articles.map(article => (
            <article style={{
              padding: '1.5rem',
              background: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem' }}>
                <embla-link 
                  href={`/article/${article.id}`}
                  style={{
                    color: '#333',
                    textDecoration: 'none',
                  }}
                >
                  {article.title}
                </embla-link>
              </h2>
              <p style={{ 
                margin: '0',
                color: '#666',
                lineHeight: '1.5',
              }}>
                {article.excerpt}
              </p>
              <div style={{ marginTop: '1rem' }}>
                <embla-link 
                  href={`/article/${article.id}`}
                  style={{
                    color: '#667eea',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                  }}
                >
                  Read more →
                </embla-link>
              </div>
            </article>
          ))}
        </div>
      </div>
    );

    this.shadowRoot.appendChild(content);
  }
}

// Register the custom element
customElements.define('example-list', ExampleList);
