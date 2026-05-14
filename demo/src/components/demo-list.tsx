import { h, Fragment } from '@thorbeck/embla';

const articles = [
  { id: 'getting-started', title: 'Getting Started with Embla' },
  { id: 'jsx-factory', title: 'JSX Factory Deep Dive' },
  { id: 'shadow-dom', title: 'Shadow DOM Patterns' },
  { id: 'router', title: 'Client-Side Routing' },
];

export class DemoList extends HTMLElement {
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

    this.shadowRoot.appendChild(
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <nav style={{ marginBottom: '1.5rem' }}>
          <embla-link href="/">← Home</embla-link>
        </nav>

        <h1 style={{ marginBottom: '1.5rem' }}>Articles</h1>

        <ul style={{ listStyle: 'none', padding: '0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {articles.map(article => (
            <li style={{
              padding: '1rem',
              border: '1px solid #e0e0e0',
              borderRadius: '6px',
              background: '#fff',
            }}>
              <embla-link href={`/article/${article.id}`}>{article.title} →</embla-link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
