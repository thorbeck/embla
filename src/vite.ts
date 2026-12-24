import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';

export interface EmblaIconPluginOptions {
  icons?: readonly string[];
  root?: string;
  include?: readonly string[];
}

interface IconNode {
  tag: string;
  attributes: Record<string, string>;
}

interface IconData {
  viewBox: string;
  nodes: IconNode[];
  style?: 'filled';
}

interface TablerNodes {
  [name: string]: Array<[string, Record<string, string | number>]>;
}

const virtualModuleId = 'virtual:embla-icons';
const resolvedVirtualModuleId = '\0virtual:embla-icons';

function listSourceFiles(directory: string, include: readonly string[]): string[] {
  const files: string[] = [];
  if (!existsSync(directory)) return files;

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') {
      continue;
    }
    const filePath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...listSourceFiles(filePath, include));
    } else if (include.some((extension) => entry.name.endsWith(extension))) {
      files.push(filePath);
    }
  }
  return files;
}

function discoverIconNames(
  root: string,
  include: readonly string[]
): Set<string> {
  const names = new Set<string>();
  const patterns = [
    /<(?:embla-icon)\b[^>]*\bname\s*=\s*(["'])([^"']+)\1/g,
    /\bname\s*[:=]\s*(["'])([^"']+)\1/g,
  ];

  for (const filePath of listSourceFiles(root, include)) {
    const source = readFileSync(filePath, 'utf8');
    for (const pattern of patterns) {
      for (const match of source.matchAll(pattern)) {
        if (match[2]) names.add(match[2]);
      }
    }
  }
  return names;
}

function loadNodes(style: 'outline' | 'filled'): TablerNodes {
  const require = createRequire(import.meta.url);
  const nodePath = require.resolve(`@tabler/icons/tabler-nodes-${style}.json`);
  return JSON.parse(readFileSync(nodePath, 'utf8')) as TablerNodes;
}

function serializeRegistry(names: Iterable<string>): Record<string, IconData> {
  const outlineNodes = loadNodes('outline');
  const filledNodes = loadNodes('filled');
  const registry: Record<string, IconData> = {};

  for (const name of names) {
    let nodes = outlineNodes[name];
    let style: 'filled' | undefined;
    if (!nodes && name.endsWith('-filled')) {
      nodes = filledNodes[name.slice(0, -'-filled'.length)];
      if (nodes) style = 'filled';
    }
    if (!Array.isArray(nodes)) continue;
    registry[name] = {
      viewBox: '0 0 24 24',
      ...(style && { style }),
      nodes: nodes.map(([tag, attributes]) => ({
        tag,
        attributes: Object.fromEntries(
          Object.entries(attributes).map(([key, value]) => [key, String(value)])
        ),
      })),
    };
  }
  return registry;
}

export function emblaIconPlugin(
  options: EmblaIconPluginOptions = {}
): Plugin {
  let registry: Record<string, IconData> = {};

  return {
    name: 'embla-icon-registry',
    buildStart() {
      const root = resolve(options.root ?? process.cwd());
      const include = options.include ?? [
        '.ts',
        '.tsx',
        '.js',
        '.jsx',
        '.vue',
        '.svelte',
        '.html',
      ];
      const names = discoverIconNames(root, include);
      for (const name of options.icons ?? []) names.add(name);
      registry = serializeRegistry(names);
    },
    resolveId(source) {
      if (source === virtualModuleId) return resolvedVirtualModuleId;
      return null;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null;
      const names = Object.keys(registry).sort();
      return `
export const iconRegistry = ${JSON.stringify(registry)};
export const iconNames = ${JSON.stringify(names)};
export function getIcon(name) { return iconRegistry[name]; }
export function hasIcon(name) { return Object.prototype.hasOwnProperty.call(iconRegistry, name); }
`;
    },
  };
}
