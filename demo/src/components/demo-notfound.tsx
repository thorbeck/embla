import { h, Fragment } from '@thorbeck/embla';

export class DemoNotFound extends HTMLElement {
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
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '5rem', margin: '2rem 0 0.5rem', lineHeight: '1' }}>404</p>
        <h1 style={{ color: '#666', marginBottom: '1rem' }}>Page Not Found</h1>
        <p style={{ color: '#888', marginBottom: '2rem' }}>
          The notfound route caught this unmatched path: <code>{window.location.pathname}</code>
        </p>
        <embla-link href="/">← Go Home</embla-link>
      </div>
    );
  }
}
