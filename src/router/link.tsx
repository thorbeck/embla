import { h } from '../jsx-factory';
import { EmblaComponent } from '../component';

export class EmblaLink extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['href', 'replace'];
  }

  protected render() {
    const href = this.getAttribute('href') || '/';

    if (this.shadowRoot) {
      const anchor = (
        <a href={href} onClick={this.handleClick}>
          <slot></slot>
        </a>
      ) as HTMLAnchorElement;

      this.shadowRoot.replaceChildren(anchor);
    }
  }

  private handleClick = (event: MouseEvent) => {
    // Allow default behavior for modified clicks (ctrl, cmd, middle-click, etc.)
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.button !== 0 ||
      new URL(this.getAttribute('href') || '/', window.location.href).origin !==
        window.location.origin
    ) {
      return;
    }

    // Prevent default link behavior
    event.preventDefault();

    const href = this.getAttribute('href') || '/';
    const replace = this.hasAttribute('replace');

    // Dispatch custom navigation event
    window.dispatchEvent(
      new CustomEvent('embla:navigate', {
        detail: { path: href, replace },
        bubbles: true,
        composed: true
      })
    );
  };
}
