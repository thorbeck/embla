import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-list.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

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
    this.shadowRoot.adoptedStyleSheets = [sheet];

    this.shadowRoot.appendChild(
      <div className="container">
        <nav className="nav">
          <embla-link href="/">← Home</embla-link>
        </nav>

        <h1 className="title">Articles</h1>

        <ul className="list">
          {articles.map(article => (
            <li className="item">
              <embla-link href={`/article/${article.id}`}>{article.title} →</embla-link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
