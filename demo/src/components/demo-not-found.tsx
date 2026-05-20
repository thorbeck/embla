import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-not-found.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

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
    this.shadowRoot.adoptedStyleSheets = [sheet];

    this.shadowRoot.appendChild(
      <div className="container">
        <p className="code">404</p>
        <h1 className="title">Page Not Found</h1>
        <p className="text">
          The notfound route caught this unmatched path: <code>{window.location.pathname}</code>
        </p>
        <embla-link href="/">← Go Home</embla-link>
      </div>
    );
  }
}
