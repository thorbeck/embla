import { h } from '../../jsx-factory';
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

    this.shadowRoot.replaceChildren(
      <svg
        className="icon"
        viewBox={iconData.viewBox}
        width={size}
        height={size}
        style={color ? { color } : undefined}
        aria-label={name}
        role="img"
        part="svg"
      >
        {iconData.paths.map((d) => (
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            part="path"
          />
        ))}
      </svg>
    );
  }
}
