import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-home.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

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
    this.shadowRoot.adoptedStyleSheets = [sheet];

    this.shadowRoot.appendChild(
      <div className="container">
        <h1 className="title">@thorbeck/embla Demo</h1>
        <p className="subtitle">
          Testing the embla package: JSX factory, Shadow DOM, Constructable Stylesheets, and Router.
        </p>

        <section className="section">
          <h2 className="section-title">
            Basic Component — h(), Fragment, Shadow DOM
          </h2>
          <demo-basic
            title="Hello from @thorbeck/embla"
            description="Rendered via the h() JSX factory into Shadow DOM, styled with a Constructable Stylesheet."
          >
            <p className="slotted-text">Slotted light-DOM content works ✓</p>
          </demo-basic>
        </section>

        <section>
          <h2 className="section-title">
            Router — EmblaRouter, EmblaRoute, EmblaLink
          </h2>
          <nav className="nav">
            <embla-link href="/articles">View article list →</embla-link>
            <embla-link href="/article/getting-started">Open article: getting-started →</embla-link>
            <embla-link href="/article/shadow-dom">Open article: shadow-dom →</embla-link>
            <embla-link href="/this-does-not-exist">Trigger 404 →</embla-link>
          </nav>
        </section>

        <section className="section">
          <h2 className="section-title">
            UI Components — EmblaButton
          </h2>
          <nav className="nav">
            <embla-link href="/button">View button demo →</embla-link>
          </nav>
        </section>
      </div>
    );
  }
}
