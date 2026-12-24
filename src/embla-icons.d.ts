declare module 'virtual:embla-icons' {
  export interface IconNode {
    tag: string;
    attributes: Record<string, string>;
  }

  export interface IconData {
    viewBox: string;
    nodes: IconNode[];
    style?: 'filled';
  }

  export type IconRegistry = Record<string, IconData>;
  export type TablerIconName =
    | keyof typeof import('@tabler/icons/icons.json')
    | `${keyof typeof import('@tabler/icons/tabler-nodes-filled.json')}-filled`;

  export const iconRegistry: IconRegistry;
  export const iconNames: readonly TablerIconName[];
  export function getIcon(name: TablerIconName | string): IconData | undefined;
  export function hasIcon(name: TablerIconName | string): boolean;
}
