export interface IconNode {
  tag: string;
  attributes: Record<string, string>;
}

export interface IconData {
  viewBox: string;
  nodes: IconNode[];
  style?: 'filled';
  /** @deprecated Use nodes. */
  paths?: string[];
}

export type IconRegistry = Record<string, IconData>;

let iconRegistry: IconRegistry = {};

export function setIconRegistry(registry: IconRegistry): void {
  iconRegistry = { ...registry };
}

export function clearIconRegistry(): void {
  iconRegistry = {};
}

export function getIcon(name: string): IconData | undefined {
  return iconRegistry[name];
}

export function hasIcon(name: string): boolean {
  return Object.prototype.hasOwnProperty.call(iconRegistry, name);
}

export function getIconRegistry(): IconRegistry {
  return { ...iconRegistry };
}
