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

  static get preUpgradeProperties(): readonly string[] {
    return ['label', 'decorative'];
  }

  static get observedAttributes(): readonly string[] {
    return ['name', 'size', 'stroke-width', 'color', 'label', 'decorative'];
  }

  get label(): string | null {
    return this.getAttribute('label');
  }

  set label(value: string | null) {
    if (value === null) this.removeAttribute('label');
    else this.setAttribute('label', value);
  }

  get decorative(): boolean {
    return this.hasAttribute('decorative');
  }

  set decorative(value: boolean) {
    this.toggleAttribute('decorative', value);
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const name = this.getAttribute('name');
    const size = this.getAttribute('size') ?? '24';
    const strokeWidth = this.getAttribute('stroke-width') ?? '1.5';
    const color = this.getAttribute('color');
    const label = this.label;
    const accessibleLabel = label ?? undefined;
    const decorative = this.decorative;

    if (!name || !hasIcon(name)) {
      this.shadowRoot.replaceChildren(
        <svg
          className="icon icon-missing"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          aria-label={decorative ? undefined : accessibleLabel}
          aria-hidden={decorative || !label ? 'true' : undefined}
          role={decorative || !label ? undefined : 'img'}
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
          aria-label={decorative ? undefined : accessibleLabel}
          aria-hidden={decorative || !label ? 'true' : undefined}
          role={decorative || !label ? undefined : 'img'}
        />
      );
      return;
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', iconData.viewBox);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    if (!decorative && label) {
      svg.setAttribute('aria-label', label);
      svg.setAttribute('role', 'img');
      svg.removeAttribute('aria-hidden');
    } else {
      svg.setAttribute('aria-hidden', 'true');
      svg.removeAttribute('aria-label');
      svg.removeAttribute('role');
    }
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
      if (iconData.style === 'filled') {
        element.setAttribute('fill', 'currentColor');
        element.setAttribute('stroke', 'none');
      }
      for (const [attribute, value] of Object.entries(node.attributes)) {
        element.setAttribute(attribute, value);
      }
      if (iconData.style !== 'filled') {
        element.setAttribute('fill', 'none');
        element.setAttribute('stroke', 'currentColor');
        element.setAttribute('stroke-width', strokeWidth);
        element.setAttribute('stroke-linecap', 'round');
        element.setAttribute('stroke-linejoin', 'round');
      }
      element.setAttribute('part', 'path');
      svg.appendChild(element);
    }

    this.shadowRoot.replaceChildren(svg);
  }
}
import { h } from '../../jsx-factory';
