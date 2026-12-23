import { EmblaComponent } from '../../component';
import { getIcon, hasIcon } from '../../icons';
import { componentSheet } from '../../styles/component';
import buttonStyles from '../button/button.module.css?inline';
import styles from './icon-button.module.css?inline';

const buttonSheet = new CSSStyleSheet();
buttonSheet.replaceSync(buttonStyles);

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export class EmblaIconButton extends EmblaComponent {
  constructor() {
    super([componentSheet, buttonSheet, sheet]);
  }

  static get observedAttributes(): readonly string[] {
    return ['name', 'icon', 'size', 'variant', 'disabled', 'loading'];
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const disabled = this.hasAttribute('disabled') || this.hasAttribute('loading');
    const loading = this.hasAttribute('loading');
    const variant = this.getAttribute('variant') ?? 'primary';
    const name = this.getAttribute('name') ?? this.getAttribute('icon');
    const size = this.getAttribute('size') ?? '18';

    const button = document.createElement('button');
    button.setAttribute('part', 'button');
    button.type = 'button';
    button.disabled = disabled;
    button.dataset.variant = variant;
    button.setAttribute('aria-busy', loading ? 'true' : 'false');

    const icon = document.createElement('span');
    icon.setAttribute('part', 'icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(this.createIcon(name, size));

    const label = document.createElement('span');
    label.setAttribute('part', 'label');
    const slot = document.createElement('slot');
    label.append(slot);

    button.append(icon, label);
    this.shadowRoot.replaceChildren(button);
  }

  private createIcon(
    name: string | null,
    size: string
  ): SVGSVGElement {
    const svg = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('part', 'svg');

    if (!name || !hasIcon(name)) {
      svg.classList.add('icon-missing');
      return svg;
    }

    const iconData = getIcon(name);
    if (!iconData) {
      svg.classList.add('icon-missing');
      return svg;
    }

    svg.setAttribute('viewBox', iconData.viewBox);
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
      element.setAttribute('stroke-width', '1.5');
      element.setAttribute('stroke-linecap', 'round');
      element.setAttribute('stroke-linejoin', 'round');
      element.setAttribute('part', 'path');
      svg.appendChild(element);
    }

    return svg;
  }
}
