/**
 * Custom JSX factory functions for creating DOM elements from TSX
 * No external dependencies - just vanilla DOM manipulation
 */

export type JSXChild = Node | string | number | boolean | null | undefined;
export type JSXChildren = JSXChild | JSXChildren[];
export type JSXComponent = (
  props: object | null,
  ...children: JSXChildren[]
) => Node;

const SVG_TAG_NAMES = new Set([
  'svg',
  'g',
  'defs',
  'symbol',
  'use',
  'path',
  'circle',
  'ellipse',
  'line',
  'polygon',
  'polyline',
  'rect',
  'text',
  'tspan',
  'textpath',
  'clippath',
  'mask',
  'pattern',
  'marker',
  'lineargradient',
  'radialgradient',
  'stop',
  'filter',
  'feblend',
  'fecolormatrix',
  'fecomponenttransfer',
  'fecomposite',
  'feconvolvematrix',
  'fediffuselighting',
  'fedisplacementmap',
  'fedistantlight',
  'fedropshadow',
  'feflood',
  'fefunca',
  'fefuncb',
  'fefuncg',
  'fefuncr',
  'fegaussianblur',
  'feimage',
  'femerge',
  'femergenode',
  'femorphology',
  'feoffset',
  'fepointlight',
  'fespecularlighting',
  'fespotlight',
  'fetile',
  'feturbulence',
]);

const SVG_ATTRIBUTE_NAMES: Record<string, string> = {
  viewBox: 'viewBox',
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  strokeMiterlimit: 'stroke-miterlimit',
  fillRule: 'fill-rule',
  clipRule: 'clip-rule',
  clipPath: 'clip-path',
  gradientUnits: 'gradientUnits',
  spreadMethod: 'spreadMethod',
};

/**
 * JSX factory function - converts JSX elements to DOM nodes
 * @param tag - HTML tag name or component constructor
 * @param props - Element properties/attributes
 * @param children - Child elements
 */
export function h(
  tag: string | JSXComponent,
  props: object | null,
  ...children: JSXChildren[]
): Node {
  // Handle function components (if needed in the future)
  if (typeof tag === "function") {
    return tag(props, ...children);
  }

  const namespace = SVG_TAG_NAMES.has(tag.toLowerCase())
    ? 'http://www.w3.org/2000/svg'
    : null;
  const element = namespace
    ? document.createElementNS(namespace, tag)
    : document.createElement(tag);

  // Apply props/attributes
  if (props) {
    Object.entries(props as Record<string, unknown>).forEach(([key, value]) => {
      if (key === "className") {
        element.setAttribute('class', String(value));
      } else if (namespace && SVG_ATTRIBUTE_NAMES[key]) {
        if (value != null) {
          element.setAttribute(SVG_ATTRIBUTE_NAMES[key], String(value));
        }
      } else if (namespace && key === "style" && typeof value === "object") {
        Object.assign((element as SVGElement).style, value);
      } else if (key === "style" && typeof value === "object") {
        Object.assign((element as HTMLElement).style, value);
      } else if (key.startsWith("on") && typeof value === "function") {
        // Event handlers: onClick -> click
        const eventName = key.substring(2).toLowerCase();
        element.addEventListener(eventName, value as EventListener);
      } else if (key.startsWith("aria-") && typeof value === "boolean") {
        element.setAttribute(key, String(value));
      } else if (typeof value === "boolean") {
        if (value) {
          element.setAttribute(key, "");
        }
      } else if (value != null) {
        element.setAttribute(key, String(value));
      }
    });
  }

  // Append children
  appendChildren(element, children);

  return element;
}

/**
 * Fragment factory - creates a DocumentFragment to hold multiple children
 * @param _props - Not used for fragments
 * @param children - Child elements
 */
export function Fragment(
  _props: object | null,
  ...children: JSXChildren[]
): DocumentFragment {
  const fragment = document.createDocumentFragment();
  appendChildren(fragment, children);
  return fragment;
}

/**
 * Helper to append children to a parent node
 */
function appendChildren(parent: Node, children: JSXChildren[]): void {
  children.forEach((child) => {
    if (Array.isArray(child)) {
      appendChildren(parent, child);
      return;
    }

    if (child == null || child === false || child === true) {
      // Skip null, undefined, false, true
      return;
    }

    if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      parent.appendChild(child);
    }
  });
}
