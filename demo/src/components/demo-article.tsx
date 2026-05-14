import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-article.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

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
    this.shadowRoot.adoptedStyleSheets = [sheet];

    this.shadowRoot.appendChild(
      <div className="container">
        <nav className="nav">
          <embla-link href="/articles">← Articles</embla-link>
        </nav>

        <h1 className="title">Article: {id}</h1>
        <p className="text">
          Route param <code>:id</code> was extracted by EmblaRouter and passed to this component
          as the <code>id</code> attribute. Current value: <strong>{id}</strong>.
        </p>
        <p className="text">
          Navigate to another article to see <code>attributeChangedCallback</code> trigger a re-render:
        </p>
        <nav className="article-nav">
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
