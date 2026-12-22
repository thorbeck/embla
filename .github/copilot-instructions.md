# Embla - GitHub Copilot Instructions

## Project purpose

Embla is an ESM web-component foundation with a custom JSX factory, native
Web Components utilities, TypeScript declarations, a small router/component
set, and optional package-provided CSS. It has zero runtime dependencies and is
not framework-specific.

Embla is not a design system or theme. It may ship CSS required for predictable
behavior and replaceable visual defaults, but it must not establish
project-specific themes or design tokens.

## CSS and component boundaries

- Keep structural CSS separate from visual defaults.
- Expose visual defaults with documented `--embla-*` custom properties and
  `part` attributes where practical.
- Keep project themes and component-specific presentation in consuming
  repositories.
- Do not introduce framework dependencies, CSS preprocessors, or runtime
  dependencies.
- Before adding or changing a package-owned component, read
  `COMPONENT_AUTHORING.md` and keep that guide authoritative.

## Canonical component pattern

- Extend `EmblaComponent`.
- Declare every public attribute in `observedAttributes`.
- Read public input from attributes and render with one
  `shadowRoot.replaceChildren(...)` path.
- Construct shared `CSSStyleSheet` instances once at module scope.
- Register explicitly with `embla.register(ClassName)`; importing a class must
  not register it.
- Add stable JSX types in `src/jsx.d.ts` for package-owned custom elements.
- Use lowercase kebab-case for tag names, attributes, slots, and custom events.
- Use native events where possible; custom events must have a typed `detail`.
- Do not add package-global JSX declarations for application-local components.

`EmblaRoute` and similar declarative configuration elements may extend
`HTMLElement` directly when they intentionally do not render a shadow tree.

## Source and build

- Language: strict TypeScript/TSX, ES2020 target.
- Build: Vite library mode with declaration output.
- Public API: `src/index.ts`.
- Package distribution: npm as `@thorbeck/embla`, with explicit `package.json`
  exports.
- Supported deployment baseline: modern browsers with native Custom Elements,
  Shadow DOM, and Constructable Stylesheets.

Do not describe Embla as GitHub-only or rely on direct implementation imports
when a package-root export exists.

## Commands

- `npm run dev`: build in watch mode.
- `npm run build`: type-check and build the ESM package.
- `npm run test`: run Vitest tests.
- `npm run test:consumer`: build and type-check the package consumer fixture.
- `npm run test:package`: build and verify published package contents/exports.
- `npm run lint`: run ESLint without modifying files.
- `npm run lint:fix`: apply available ESLint fixes.
- `npm run storybook`: run Storybook locally.
- `npm run build-storybook`: build Storybook.
- `npm run check`: run lint, tests, consumer/package checks, and Storybook build.

Keep tests as a separate command from Storybook. Validate consumer/package
surface changes with `npm run test:consumer` and `npm run test:package`.
