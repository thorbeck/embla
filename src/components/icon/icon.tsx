import { EmblaComponent } from '../../component';
import { componentSheet } from '../../styles/component';
import { getIcon, hasIcon } from '../../icons';
import styles from './icon.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class EmblaIcon extends EmblaComponent {
  constructor() {
    super([componentSheet, sheet]);
  }

  static get observedAttributes(): readonly string[] {
    return ['name', 'size', 'stroke-width', 'color'];
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const name = this.getAttribute('name');
    const size = this.getAttribute('size') ?? '24';
    const strokeWidth = this.getAttribute('stroke-width') ?? '1.5';
    const color = this.getAttribute('color');

    if (!name || !hasIcon(name)) {
      this.shadowRoot.replaceChildren(
        <svg
          className="icon icon-missing"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          aria-label={`Icon not found: ${name || 'unknown'}`}
          role="img"
        />
      );
      return;
    }

    const iconData = getIcon(name);
    if (!iconData) {
      this.shadowRoot.replaceChildren(
        <svg
          className="icon icon-missing"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          aria-label={`Icon not found: ${name}`}
          role="img"
        />
      );
      return;
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', iconData.viewBox);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('aria-label', name);
    svg.setAttribute('role', 'img');
    svg.setAttribute('part', 'svg');
    if (color) svg.style.color = color;

    const nodes = iconData.nodes ?? (iconData.paths ?? []).map((d) => ({
      tag: 'path',
      attributes: { d },
    }));

    for (const node of nodes) {
      const element = document.createElementNS(
        'http://www.w3.org/2000/svg',
        node.tag
      );
      for (const [attribute, value] of Object.entries(node.attributes)) {
        element.setAttribute(attribute, value);
      }
      element.setAttribute('fill', 'none');
      element.setAttribute('stroke', 'currentColor');
      element.setAttribute('stroke-width', strokeWidth);
      element.setAttribute('stroke-linecap', 'round');
      element.setAttribute('stroke-linejoin', 'round');
      element.setAttribute('part', 'path');
      svg.appendChild(element);
    }

    this.shadowRoot.replaceChildren(svg);
  }
}
import { h } from '../../jsx-factory';
