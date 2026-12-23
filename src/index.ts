// eslint-disable-next-line @typescript-eslint/triple-slash-reference -- Package-wide JSX declarations must remain available to source consumers.
/// <reference path="./jsx.d.ts" />

/**
 * Embla - Functional web component library
 * Export JSX factory and type definitions for building native web components
 */

export { h, Fragment } from './jsx-factory';
export type { JSXChild, JSXChildren, JSXComponent } from './jsx-factory';
export { EmblaComponent } from './component';

// Router components
export { EmblaRouter } from './router/router';
export { EmblaRoute } from './router/route';
export { EmblaLink } from './router/link';
export type { RouteParams, RouteContext, RouteConfig } from './router/router';

// UI components
export {
  EmblaButton,
  type EmblaButtonAppearance,
  type EmblaButtonSize,
  type EmblaButtonVariant,
} from './components/button';
export { EmblaIcon } from './components/icon';
export { EmblaIconButton } from './components/icon-button';

// Icon utilities
export {
  getIcon,
  hasIcon,
  setIconRegistry,
  clearIconRegistry,
  getIconRegistry,
} from './icons';
export type { IconData, IconNode, IconRegistry } from './icons';

// Utilities
export { embla, toKebabCase } from './embla';
