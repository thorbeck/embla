import { EmblaComponent } from '../../component';
import { componentSheet } from '../../styles/component';
import {
  normalizeButtonAppearance,
  normalizeButtonSize,
  resolveButtonVariant,
  type EmblaButtonAppearance,
  type EmblaButtonSize,
  type EmblaButtonVariant,
} from './button-api';
import styles from './button.module.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);
let descriptionId = 0;

export type {
  EmblaButtonAppearance,
  EmblaButtonSize,
  EmblaButtonVariant,
} from './button-api';

export class EmblaButton extends EmblaComponent {
  #accessibleObserver: MutationObserver | null = null;

  constructor() {
    super([componentSheet, sheet]);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.observeAccessibleReferences();
  }

  disconnectedCallback(): void {
    this.#accessibleObserver?.disconnect();
    this.#accessibleObserver = null;
  }

  static get preUpgradeProperties(): readonly string[] {
    return [
      'label',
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
      'withCaret',
    ];
  }

  static get observedAttributes(): readonly string[] {
    return [
      'appearance',
      'variant',
      'size',
      'pill',
      'disabled',
      'loading',
      'label',
      'href',
      'target',
      'rel',
      'download',
      'with-caret',
      'aria-label',
      'aria-labelledby',
      'aria-describedby',
      'title',
    ];
  }

  get label(): string | null {
    return this.getAttribute('label');
  }

  set label(value: string | null) {
    if (value === null) this.removeAttribute('label');
    else this.setAttribute('label', value);
  }

  get appearance(): EmblaButtonAppearance {
    return normalizeButtonAppearance(this.getAttribute('appearance'));
  }

  set appearance(value: EmblaButtonAppearance) {
    this.setAttribute('appearance', value);
  }

  get variant(): EmblaButtonVariant | null {
    return resolveButtonVariant(this.getAttribute('variant'));
  }

  set variant(value: EmblaButtonVariant | null) {
    if (value === null) this.removeAttribute('variant');
    else this.setAttribute('variant', value);
  }

  get size(): EmblaButtonSize {
    return normalizeButtonSize(this.getAttribute('size'));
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
    const variant = resolveButtonVariant(rawVariant);
    if (variant === null) control.removeAttribute('data-variant');
    else control.dataset.variant = variant;
    control.dataset.appearance = normalizeButtonAppearance(
      this.getAttribute('appearance')
    );
    control.dataset.size = this.size;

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
      if (inactive) anchor.removeAttribute('href');
      else anchor.href = href ?? '';
      this.copyAttribute(anchor, 'target', this.target);
      this.copyAttribute(anchor, 'rel', this.rel);
      this.copyAttribute(anchor, 'download', this.download);
      if (inactive) anchor.setAttribute('aria-disabled', 'true');
      else anchor.removeAttribute('aria-disabled');
      anchor.tabIndex = inactive ? -1 : 0;
    }

    if (loading) {
      control.setAttribute('aria-busy', 'true');
      this.setAttribute('aria-busy', 'true');
    } else {
      control.removeAttribute('aria-busy');
      this.removeAttribute('aria-busy');
    }
    if (inactive) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');

    this.copyAccessibleAttributes(control);

    control.onclick = (event) => {
      if (inactive) {
        event.preventDefault();
        event.stopPropagation();
        return false;
      }
      return true;
    };
    control.onkeydown = (event) => {
      if (inactive && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const start = document.createElement('span');
    start.setAttribute('part', 'start');
    start.className = 'start';
    const startSlot = document.createElement('slot');
    startSlot.name = 'start';
    startSlot.addEventListener('slotchange', () => {
      start.hidden = startSlot.assignedNodes({ flatten: true }).length === 0;
    });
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
    endSlot.addEventListener('slotchange', () => {
      end.hidden = endSlot.assignedNodes({ flatten: true }).length === 0;
    });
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
    start.hidden = startSlot.assignedNodes({ flatten: true }).length === 0;
    end.hidden = endSlot.assignedNodes({ flatten: true }).length === 0;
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

  private copyAccessibleAttributes(control: HTMLElement): void {
    for (const name of ['aria-label', 'title'] as const) {
      const value = this.getAttribute(name);
      if (value === null) control.removeAttribute(name);
      else control.setAttribute(name, value);
    }

    const labelledBy = this.getAttribute('aria-labelledby');
    const resolvedLabel = labelledBy
      ? this.resolveReferencedText(labelledBy)
      : null;
    if (resolvedLabel) {
      control.setAttribute('aria-label', resolvedLabel);
    } else if (this.label && !this.hasAttribute('aria-label')) {
      control.setAttribute('aria-label', this.label);
    }

    const describedBy = this.getAttribute('aria-describedby');
    const resolvedDescription = describedBy
      ? this.resolveReferencedText(describedBy)
      : null;
    if (resolvedDescription) {
      let description = this.shadowRoot?.querySelector<HTMLElement>(
        '[data-embla-description]'
      );
      if (!description) {
        description = document.createElement('span');
        description.dataset.emblaDescription = '';
        description.className = 'embla-description';
        description.id = `embla-description-${++descriptionId}`;
      }
      description.textContent = resolvedDescription;
      this.shadowRoot?.append(description);
      control.setAttribute('aria-describedby', description.id);
    } else {
      const description = this.shadowRoot?.querySelector(
        '[data-embla-description]'
      );
      description?.remove();
      control.removeAttribute('aria-describedby');
    }
  }

  private resolveReferencedText(value: string): string | null {
    const parts = value
      .split(/\s+/)
      .map((id) => {
        const element = document.getElementById(id);
        if (element) return element.textContent?.trim() ?? '';
        const root = this.getRootNode();
        if (root instanceof ShadowRoot) {
          return root.getElementById(id)?.textContent?.trim() ?? '';
        }
        if (root instanceof Document) {
          return root.getElementById(id)?.textContent?.trim() ?? '';
        }
        return '';
      })
      .filter(Boolean);

    return parts.length > 0 ? parts.join(' ') : null;
  }

  private observeAccessibleReferences(): void {
    this.#accessibleObserver?.disconnect();
    if (
      !this.hasAttribute('aria-labelledby') &&
      !this.hasAttribute('aria-describedby')
    ) {
      return;
    }

    this.#accessibleObserver = new MutationObserver(() => {
      if (this.isConnected) this.render();
    });
    this.#accessibleObserver.observe(document.documentElement, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  private updateIconOnlyState(slot: HTMLSlotElement): void {
    const nodes = slot.assignedNodes({ flatten: true });
    const visibleNodes = nodes.filter((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return Boolean(node.textContent?.trim());
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return false;
      return this.isIconNode(node as Element) ||
        (node.textContent?.trim().length ?? 0) === 0;
    });
    const onlyNode = visibleNodes[0];
    const iconOnly =
      visibleNodes.length === 1 &&
      onlyNode?.nodeType === Node.ELEMENT_NODE &&
      this.isIconNode(onlyNode as Element) &&
      !this.hasAttribute('with-caret');
    this.toggleAttribute('icon-only', iconOnly);
  }

  private isIconNode(element: Element): boolean {
    if (element.matches('embla-icon, svg, img')) return true;
    if (element.matches('[role="img"], [aria-label], [data-icon], .icon')) {
      return true;
    }
    return (
      (element.textContent?.trim().length ?? 0) === 0 &&
      element.querySelector(
        'embla-icon, svg, img, [role="img"], [data-icon], .icon'
      ) !== null
    );
  }

}
