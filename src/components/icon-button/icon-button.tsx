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
    return [
      'name',
      'icon',
      'size',
      'button-size',
      'appearance',
      'variant',
      'pill',
      'disabled',
      'loading',
      'href',
      'target',
      'rel',
      'download',
      'with-caret',
      'label',
    ];
  }

  protected render(): void {
    if (!this.shadowRoot) return;

    const disabled = this.hasAttribute('disabled') || this.hasAttribute('loading');
    const loading = this.hasAttribute('loading');
    const inactive = disabled;
    const variant = this.normalizeVariant(this.getAttribute('variant'));
    const appearance = this.normalizeAppearance(
      this.getAttribute('appearance'),
      this.getAttribute('variant')
    );
    const buttonSize = this.normalizeSize(this.getAttribute('button-size'));
    const name = this.getAttribute('name') ?? this.getAttribute('icon');
    const size = this.getAttribute('size') ?? '18';
    const href = this.getAttribute('href');

    let control = this.shadowRoot.querySelector<HTMLElement>('button, a.control');
    const tagName = href !== null ? 'a' : 'button';
    if (!control || control.tagName.toLowerCase() !== tagName) {
      control = document.createElement(tagName);
      control.className = 'control';
      const oldControl = this.shadowRoot.querySelector('button, a.control');
      oldControl?.replaceWith(control);
      if (!oldControl) this.shadowRoot.prepend(control);
    }

    control.setAttribute('part', 'button');
    control.dataset.variant = variant;
    control.dataset.appearance = appearance;
    control.dataset.size = buttonSize;
    control.setAttribute('aria-busy', loading ? 'true' : 'false');

    if (tagName === 'button') {
      const button = control as HTMLButtonElement;
      button.type = 'button';
      button.disabled = inactive;
      button.removeAttribute('href');
      button.removeAttribute('target');
      button.removeAttribute('rel');
      button.removeAttribute('download');
      button.removeAttribute('aria-disabled');
      button.removeAttribute('tabindex');
    } else {
      const anchor = control as HTMLAnchorElement;
      anchor.href = href ?? '';
      this.copyAttribute(anchor, 'target', this.getAttribute('target'));
      this.copyAttribute(anchor, 'rel', this.getAttribute('rel'));
      this.copyAttribute(anchor, 'download', this.getAttribute('download'));
      anchor.setAttribute('aria-disabled', inactive ? 'true' : 'false');
      anchor.tabIndex = inactive ? -1 : 0;
    }

    const accessibleLabel = this.getAttribute('label') ?? this.getAttribute('aria-label');
    if (accessibleLabel) control.setAttribute('aria-label', accessibleLabel);
    else control.removeAttribute('aria-label');

    control.onclick = () => inactive ? false : true;

    const icon = document.createElement('span');
    icon.setAttribute('part', 'icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(this.createIcon(name, size));

    const label = document.createElement('span');
    label.setAttribute('part', 'label');
    const slot = document.createElement('slot');
    label.append(slot);

    control.replaceChildren(icon, label);

    if (this.hasAttribute('with-caret')) {
      const caret = document.createElement('span');
      caret.setAttribute('part', 'caret');
      caret.className = 'caret';
      caret.setAttribute('aria-hidden', 'true');
      control.append(caret);
    }

    if (loading) {
      const spinner = document.createElement('span');
      spinner.setAttribute('part', 'spinner');
      spinner.className = 'spinner';
      spinner.setAttribute('aria-hidden', 'true');
      control.append(spinner);
    }
  }

  private copyAttribute(
    element: HTMLAnchorElement,
    name: string,
    value: string | null
  ): void {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }

  private normalizeVariant(value: string | null):
    'neutral' | 'brand' | 'success' | 'warning' | 'danger' {
    return value === 'brand' ||
      value === 'primary' ||
      value === 'secondary' ||
      value === 'tertiary'
      ? 'brand'
      : value === 'success' ||
      value === 'warning' ||
      value === 'danger'
      ? value
      : 'neutral';
  }

  private normalizeAppearance(
    value: string | null,
    legacyVariant: string | null
  ):
    'accent' | 'filled' | 'filled-outlined' | 'outlined' | 'plain' {
    return value === 'filled' ||
      value === 'filled-outlined' ||
      value === 'outlined' ||
      value === 'plain'
      ? value
      : legacyVariant === 'secondary'
        ? 'outlined'
        : legacyVariant === 'tertiary'
          ? 'plain'
          : 'accent';
  }

  private normalizeSize(value: string | null):
    'xs' | 's' | 'm' | 'l' | 'xl' {
    return value === 'xs' ||
      value === 's' ||
      value === 'l' ||
      value === 'xl'
      ? value
      : 'm';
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
