/**
 * TypeScript JSX type definitions for custom JSX factory
 */

import type {
  EmblaButtonAppearance,
  EmblaButtonSize,
  EmblaButtonVariant,
} from './index';

type PackagedJSXChild = Node | string | number | boolean | null | undefined;
type PackagedJSXChildren = PackagedJSXChild | PackagedJSXChildren[];

declare global {
  namespace JSX {
    type Element = Node;
    interface ElementClass {}

    // All standard HTML elements
    interface IntrinsicElements {
      [elemName: string]: HTMLAttributes;
      
      // Common HTML elements with better typing
      div: HTMLAttributes;
      span: HTMLAttributes;
      p: HTMLAttributes;
      a: AnchorHTMLAttributes;
      button: ButtonHTMLAttributes;
      input: InputHTMLAttributes;
      textarea: TextareaHTMLAttributes;
      select: SelectHTMLAttributes;
      label: HTMLAttributes;
      form: FormHTMLAttributes;
      h1: HTMLAttributes;
      h2: HTMLAttributes;
      h3: HTMLAttributes;
      h4: HTMLAttributes;
      h5: HTMLAttributes;
      h6: HTMLAttributes;
      img: ImgHTMLAttributes;
      ul: HTMLAttributes;
      ol: HTMLAttributes;
      li: HTMLAttributes;
      section: HTMLAttributes;
      article: HTMLAttributes;
      nav: HTMLAttributes;
      header: HTMLAttributes;
      footer: HTMLAttributes;
      main: HTMLAttributes;
      aside: HTMLAttributes;
      style: HTMLAttributes;
      slot: HTMLAttributes;
      
      // SVG elements
      svg: SVGAttributes;
      path: SVGAttributes;
      
      // Router components
      'embla-router': RouterHTMLAttributes;
      'embla-route': RouteHTMLAttributes;
      'embla-link': LinkHTMLAttributes;
      'embla-button': ButtonComponentHTMLAttributes;
      'embla-icon-button': IconButtonHTMLAttributes;
      
      // Icon component
      'embla-icon': IconHTMLAttributes;
      
      // CSS-only layout primitives
      'embla-grid': GridHTMLAttributes;
      'embla-stack': StackHTMLAttributes;
    }

    interface ElementChildrenAttribute {
      children: {};
    }

    // Base HTML attributes
    interface HTMLAttributes {
      className?: string;
      class?: string;
      id?: string;
      part?: string;
      style?: Partial<CSSStyleDeclaration> | string;
      title?: string;
      htmlFor?: string;
      tabIndex?: number;
      children?: PackagedJSXChildren;

      // Event handlers
      onClick?: (event: MouseEvent) => void;
      onInput?: (event: Event) => void;
      onChange?: (event: Event) => void;
      onSubmit?: (event: Event) => void;
      onFocus?: (event: FocusEvent) => void;
      onBlur?: (event: FocusEvent) => void;
      onKeyDown?: (event: KeyboardEvent) => void;
      onKeyUp?: (event: KeyboardEvent) => void;
      onMouseEnter?: (event: MouseEvent) => void;
      onMouseLeave?: (event: MouseEvent) => void;
      
      // SVG-style accessibility and metadata attributes not covered above
      'aria-label'?: string;
      'aria-labelledby'?: string;
      'aria-describedby'?: string;
      'aria-hidden'?: boolean | 'true' | 'false';
      'aria-invalid'?: boolean | 'true' | 'false';
      'aria-expanded'?: boolean | 'true' | 'false';
      'aria-controls'?: string;
      'aria-live'?: 'off' | 'polite' | 'assertive';
      role?: string;
      [key: `data-${string}`]: string | number | boolean | undefined;
    }

    interface AnchorHTMLAttributes extends HTMLAttributes {
      href?: string;
      target?: string;
      rel?: string;
    }

    interface ButtonHTMLAttributes extends HTMLAttributes {
      type?: 'button' | 'submit' | 'reset';
      disabled?: boolean;
    }

    interface InputHTMLAttributes extends HTMLAttributes {
      type?: string;
      value?: string | number;
      placeholder?: string;
      disabled?: boolean;
      required?: boolean;
      name?: string;
    }

    interface TextareaHTMLAttributes extends HTMLAttributes {
      value?: string | number;
      placeholder?: string;
      disabled?: boolean;
      required?: boolean;
      name?: string;
      rows?: number;
    }

    interface SelectHTMLAttributes extends HTMLAttributes {
      value?: string | number;
      disabled?: boolean;
      required?: boolean;
      name?: string;
    }

    interface FormHTMLAttributes extends HTMLAttributes {
      action?: string;
      method?: string;
    }

    interface ImgHTMLAttributes extends HTMLAttributes {
      src?: string;
      alt?: string;
      width?: number | string;
      height?: number | string;
      loading?: 'lazy' | 'eager';
    }

    interface SVGAttributes extends HTMLAttributes {
      viewBox?: string;
      width?: number | string;
      height?: number | string;
      fill?: string;
      stroke?: string;
      strokeWidth?: string | number;
      strokeLinecap?: 'butt' | 'round' | 'square';
      strokeLinejoin?: 'miter' | 'round' | 'bevel';
      d?: string;
      xmlns?: string;
    }

    // Router component attributes
    interface RouterHTMLAttributes extends HTMLAttributes {
      // embla-router has no special attributes
    }

    interface RouteHTMLAttributes extends HTMLAttributes {
      path?: string;
      component?: string;
      title?: string;
      base?: boolean;
      notfound?: boolean;
    }

    interface LinkHTMLAttributes extends HTMLAttributes {
      href?: string;
      replace?: boolean;
    }

    interface ButtonComponentHTMLAttributes extends HTMLAttributes {
      appearance?: EmblaButtonAppearance;
      variant?: EmblaButtonVariant;
      size?: EmblaButtonSize;
      pill?: boolean;
      disabled?: boolean;
      loading?: boolean;
      type?: 'button';
      href?: string;
      target?: '_self' | '_blank' | '_parent' | '_top' | string;
      rel?: string;
      download?: string;
      'with-caret'?: boolean;
      label?: string;
      'aria-label'?: string;
      'aria-labelledby'?: string;
      'aria-describedby'?: string;
    }

    interface IconHTMLAttributes extends HTMLAttributes {
      name?: string;
      size?: string | number;
      'stroke-width'?: string | number;
      color?: string;
      label?: string;
      decorative?: boolean;
    }

    interface IconButtonHTMLAttributes extends HTMLAttributes {
      appearance?: EmblaButtonAppearance;
      variant?: EmblaButtonVariant;
      pill?: boolean;
      disabled?: boolean;
      loading?: boolean;
      href?: string;
      target?: '_self' | '_blank' | '_parent' | '_top' | string;
      rel?: string;
      download?: string;
      'with-caret'?: boolean;
      name?: string;
      icon?: string;
      size?: string | number;
      'button-size'?: EmblaButtonSize;
      label?: string;
    }

    interface GridHTMLAttributes extends HTMLAttributes {
      responsive?: boolean;
    }

    interface StackHTMLAttributes extends HTMLAttributes {
      equal?: boolean;
    }
  }
}

export {};
