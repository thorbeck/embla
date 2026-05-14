import { h, Fragment } from '@thorbeck/embla';

export class DemoHome extends HTMLElement {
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
        <h1 style={{ marginBottom: '0.5rem' }}>@thorbeck/embla Demo</h1>
        <p style={{ color: '#666', marginBottom: '2.5rem' }}>
          Testing the embla package: JSX factory, Shadow DOM, Constructable Stylesheets, and Router.
        </p>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem', borderBottom: '1px solid #e0e0e0', paddingBottom: '0.5rem' }}>
            Basic Component — h(), Fragment, Shadow DOM
          </h2>
          <demo-basic
            title="Hello from @thorbeck/embla"
            description="Rendered via the h() JSX factory into Shadow DOM, styled with a Constructable Stylesheet."
          >
            <p style={{ color: '#667eea', fontStyle: 'italic' }}>Slotted light-DOM content works ✓</p>
          </demo-basic>
        </section>

        <section>
          <h2 style={{ marginBottom: '1rem', borderBottom: '1px solid #e0e0e0', paddingBottom: '0.5rem' }}>
            Router — EmblaRouter, EmblaRoute, EmblaLink
          </h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <embla-link href="/articles">View article list →</embla-link>
            <embla-link href="/article/getting-started">Open article: getting-started →</embla-link>
            <embla-link href="/article/shadow-dom">Open article: shadow-dom →</embla-link>
            <embla-link href="/this-does-not-exist">Trigger 404 →</embla-link>
          </nav>
        </section>
      </div>
    );
  }
}
