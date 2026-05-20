import { h, Fragment } from '@thorbeck/embla';
import styles from './demo-button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class DemoButton extends HTMLElement {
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

        <h1 className="title">EmblaButton</h1>
        <p className="subtitle">
          A native web component wrapping a{' '}<code>&lt;button&gt;</code> in Shadow DOM.
          Supports <code>variant</code>, <code>disabled</code>, and <code>type</code> attributes.
        </p>

        <section className="section">
          <h2 className="section-title">Variants</h2>
          <p className="section-description">
            Set the <code>variant</code> attribute to <code>primary</code>, <code>secondary</code>, or <code>danger</code>.
            Defaults to <code>primary</code> when omitted.
          </p>
          <div className="row">
            <div>
              <embla-button>Primary</embla-button>
              <p className="label">default / primary</p>
            </div>
            <div>
              <embla-button variant="secondary">Secondary</embla-button>
              <p className="label">secondary</p>
            </div>
            <div>
              <embla-button variant="danger">Danger</embla-button>
              <p className="label">danger</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Disabled state</h2>
          <p className="section-description">
            Add the <code>disabled</code> attribute to prevent interaction.
          </p>
          <div className="row">
            <div>
              <embla-button disabled>Primary</embla-button>
              <p className="label">primary disabled</p>
            </div>
            <div>
              <embla-button variant="secondary" disabled>Secondary</embla-button>
              <p className="label">secondary disabled</p>
            </div>
            <div>
              <embla-button variant="danger" disabled>Danger</embla-button>
              <p className="label">danger disabled</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Click events</h2>
          <p className="section-description">
            Click events bubble out of Shadow DOM. Listen on the host element with{' '}
            <code>addEventListener('click', ...)</code>.
          </p>
          <div className="row">
            <embla-button id="click-demo">Click me</embla-button>
            <span id="click-output" className="label">No clicks yet</span>
          </div>
        </section>
      </div>
    );

    // Wire up click counter after render
    let count = 0;
    const btn = this.shadowRoot.querySelector('#click-demo');
    const output = this.shadowRoot.querySelector('#click-output');
    if (btn && output) {
      btn.addEventListener('click', () => {
        count++;
        output.textContent = `Clicked ${count} time${count === 1 ? '' : 's'}`;
      });
    }
  }
}
