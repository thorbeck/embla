import { h, Fragment } from '@thorbeck/embla';

export class DemoArticle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    const id = this.getAttribute('id') ?? 'unknown';

    this.shadowRoot.innerHTML = '';

    this.shadowRoot.appendChild(
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <nav style={{ marginBottom: '1.5rem' }}>
          <embla-link href="/articles">← Articles</embla-link>
        </nav>

        <h1 style={{ marginBottom: '1rem' }}>Article: {id}</h1>
        <p style={{ color: '#555', lineHeight: '1.6' }}>
          Route param <code>:id</code> was extracted by EmblaRouter and passed to this component
          as the <code>id</code> attribute. Current value: <strong>{id}</strong>.
        </p>
        <p style={{ color: '#555', lineHeight: '1.6', marginTop: '1rem' }}>
          Navigate to another article to see <code>attributeChangedCallback</code> trigger a re-render:
        </p>
        <nav style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
          <embla-link href="/article/getting-started">getting-started</embla-link>
          <embla-link href="/article/jsx-factory">jsx-factory</embla-link>
          <embla-link href="/article/shadow-dom">shadow-dom</embla-link>
        </nav>
      </div>
    );
  }

  static get observedAttributes() {
    return ['id'];
  }

  attributeChangedCallback(_name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) this.render();
  }
}
