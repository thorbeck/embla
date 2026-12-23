import { EmblaComponent } from '../../component';
import { componentSheet } from '../../styles/component';
import styles from './button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

export type EmblaButtonAppearance =
  | 'accent'
  | 'filled'
  | 'filled-outlined'
  | 'outlined'
  | 'plain';
export type EmblaButtonVariant =
  | 'neutral'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger';
export type EmblaButtonSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export class EmblaButton extends EmblaComponent {
  constructor() {
    super([componentSheet, sheet]);
  }

  static get observedAttributes(): readonly string[] {
    return [
      'appearance',
      'variant',
      'size',
      'pill',
      'disabled',
      'loading',
      'href',
      'target',
      'rel',
      'download',
      'with-caret',
    ];
  }

  get appearance(): EmblaButtonAppearance {
    return this.normalizeAppearance(
      this.getAttribute('appearance'),
      this.getAttribute('variant')
    );
  }

  set appearance(value: EmblaButtonAppearance) {
    this.setAttribute('appearance', value);
  }

  get variant(): EmblaButtonVariant {
    return this.normalizeVariant(this.getAttribute('variant'));
  }

  set variant(value: EmblaButtonVariant) {
    this.setAttribute('variant', value);
  }

  get size(): EmblaButtonSize {
    return this.normalizeSize(this.getAttribute('size'));
  }

  set size(value: EmblaButtonSize) {
    this.setAttribute('size', value);
  }

  get pill(): boolean {
    return this.hasAttribute('pill');
  }

  set pill(value: boolean) {
    this.toggleAttribute('pill', value);
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }

  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value);
  }

  get loading(): boolean {
    return this.hasAttribute('loading');
  }

  set loading(value: boolean) {
    this.toggleAttribute('loading', value);
  }

  get href(): string | null {
    return this.getAttribute('href');
  }

  set href(value: string | null) {
    if (value === null) this.removeAttribute('href');
    else this.setAttribute('href', value);
  }

  get target(): string | null {
    return this.getAttribute('target');
  }

  set target(value: string | null) {
    if (value === null) this.removeAttribute('target');
    else this.setAttribute('target', value);
  }

  get rel(): string | null {
    return this.getAttribute('rel');
  }

  set rel(value: string | null) {
    if (value === null) this.removeAttribute('rel');
    else this.setAttribute('rel', value);
  }

  get download(): string | null {
    return this.getAttribute('download');
  }

  set download(value: string | null) {
    if (value === null) this.removeAttribute('download');
    else this.setAttribute('download', value);
  }

  get withCaret(): boolean {
    return this.hasAttribute('with-caret');
  }

  set withCaret(value: boolean) {
    this.toggleAttribute('with-caret', value);
  }

  override focus(options?: FocusOptions): void {
    const control = this.getControl();
    control?.focus(options);
  }

  override blur(): void {
    this.getControl()?.blur();
  }

  override click(): void {
    if (this.disabled || this.loading) return;
    this.getControl()?.click();
  }

  protected render() {
    if (!this.shadowRoot) return;

    const disabled = this.disabled;
    const loading = this.hasAttribute('loading');
    const inactive = disabled || loading;
    const href = this.getAttribute('href');
    const tagName = href !== null ? 'a' : 'button';
    let control = this.shadowRoot.querySelector<HTMLElement>('button, a.control');

    if (!control || control.tagName.toLowerCase() !== tagName) {
      control = document.createElement(tagName);
      control.className = 'control';
      const oldControl = this.shadowRoot.querySelector('button, a.control');
      oldControl?.replaceWith(control);
      if (!oldControl) this.shadowRoot.prepend(control);
    }

    control.setAttribute('part', 'button');
    const rawVariant = this.getAttribute('variant');
    control.dataset.variant = this.normalizeVariant(rawVariant);
    control.dataset.appearance = this.normalizeAppearance(
      this.getAttribute('appearance'),
      rawVariant
    );
    control.dataset.size = this.size;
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
      this.copyAttribute(anchor, 'target', this.target);
      this.copyAttribute(anchor, 'rel', this.rel);
      this.copyAttribute(anchor, 'download', this.download);
      anchor.setAttribute('aria-disabled', inactive ? 'true' : 'false');
      anchor.tabIndex = inactive ? -1 : 0;
    }

    this.setAttribute('aria-busy', loading ? 'true' : 'false');
    this.toggleAttribute('aria-disabled', inactive);

    control.onclick = () => {
      if (inactive) return false;
      return true;
    };

    const start = document.createElement('span');
    start.setAttribute('part', 'start');
    start.className = 'start';
    const startSlot = document.createElement('slot');
    startSlot.name = 'start';
    start.append(startSlot);

    const label = document.createElement('span');
    label.setAttribute('part', 'label');
    label.className = 'label';
    const defaultSlot = document.createElement('slot');
    defaultSlot.addEventListener('slotchange', () => {
      this.updateIconOnlyState(defaultSlot);
    });
    label.append(defaultSlot);

    const end = document.createElement('span');
    end.setAttribute('part', 'end');
    end.className = 'end';
    const endSlot = document.createElement('slot');
    endSlot.name = 'end';
    end.append(endSlot);

    const caret = document.createElement('span');
    caret.setAttribute('part', 'caret');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');

    const spinner = document.createElement('span');
    spinner.setAttribute('part', 'spinner');
    spinner.className = 'spinner';
    spinner.setAttribute('aria-hidden', 'true');

    control.replaceChildren(start, label, end);
    if (this.withCaret) control.append(caret);
    if (loading) control.append(spinner);

    this.updateIconOnlyState(defaultSlot);
  }

  private getControl(): HTMLElement | null {
    return this.shadowRoot?.querySelector<HTMLElement>('button, a.control') ?? null;
  }

  private copyAttribute(
    element: HTMLAnchorElement,
    name: string,
    value: string | null
  ): void {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }

  private updateIconOnlyState(slot: HTMLSlotElement): void {
    const nodes = slot.assignedNodes({ flatten: true });
    const visibleNodes = nodes.filter((node) =>
      node.nodeType === Node.ELEMENT_NODE ||
      (node.nodeType === Node.TEXT_NODE && node.textContent?.trim())
    );
    const onlyNode = visibleNodes[0];
    const iconOnly =
      visibleNodes.length === 1 &&
      onlyNode?.nodeType === Node.ELEMENT_NODE &&
      !this.hasAttribute('with-caret');
    this.toggleAttribute('icon-only', iconOnly);
  }

  private normalizeAppearance(
    value: string | null,
    legacyVariant: string | null = null
  ): EmblaButtonAppearance {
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

  private normalizeVariant(value: string | null): EmblaButtonVariant {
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

  private normalizeSize(value: string | null): EmblaButtonSize {
    return value === 'xs' ||
      value === 's' ||
      value === 'l' ||
      value === 'xl'
      ? value
      : 'm';
  }
}
