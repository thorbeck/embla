# Embla web-platform adoption audit

Audit date: 2027-01-02

This audit inventories the named CSS Wrapped 2025 and 2026 features, traces
them to the current Embla repository, and proposes issue-ready adoption scopes.
It does not implement production behavior.

## Evidence and policy

Primary roundup sources:

- [CSS Wrapped 2025](https://chrome.dev/css-wrapped-2025/)
- [CSS Wrapped 2026](https://chrome.dev/css-wrapped-2026/)

Authoritative implementation evidence includes the
[HTML specification](https://html.spec.whatwg.org/multipage/),
[CSS specifications](https://drafts.csswg.org/),
[DOM specification](https://dom.spec.whatwg.org/),
and [MDN Web Docs](https://developer.mozilla.org/docs/Web).
Chrome shipping status from the roundup is not treated as cross-browser
support. Where a row is marked “verify,” the lack of a stable cross-engine claim
is recorded rather than inferred from Chromium availability.

Embla follows the compatibility policy in
[COMPONENT_AUTHORING.md](../COMPONENT_AUTHORING.md): Baseline and cross-engine
support inform, but do not determine, adoption. Consuming projects own
compatibility beyond Embla's latest-stable Chromium, Firefox, and Safari
target. Optional appearance may degrade. A foundational feature that would
change the browser contract requires an explicit owner decision.

Dispositions:

- **Already used**: current Embla source or policy already uses the capability.
- **Adopt now**: low-risk, native-first work with sufficient evidence.
- **Optional enhancement**: useful but should remain capability-dependent.
- **Future candidate**: needs an owner decision, reusable need, or more evidence.
- **Consumer-owned**: application-specific or belongs in consuming CSS/JavaScript.
- **Not relevant**: no justified Embla foundation or component use.

## CSS Wrapped 2025: 22 entries

| Capability | Embla relevance | Support and constraints (2027-01-02) | Disposition | Value, risk, and verification |
| --- | --- | --- | --- | --- |
| [Invoker Commands](https://chrome.dev/css-wrapped-2025/#invoker-commands) / [MDN](https://developer.mozilla.org/docs/Web/API/Invoker_Commands_API) | `dialog`, `popover`, or future overlay components may remove imperative trigger handlers. | Chrome 135 shipped it. Firefox/Safari support differs; verify via MDN and actual engines. Unsupported browsers need native JS fallbacks or no enhanced capability. | Future candidate | Meaningful code reduction if a reusable overlay component is adopted. Regressions: source-element semantics, custom commands, Shadow DOM boundaries, and keyboard behavior. Real-browser and accessibility tests required. |
| [Dialog Light Dismiss](https://chrome.dev/css-wrapped-2025/#dialog-light-dismiss) / [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) | Reset CSS already preserves/reverts native modal behavior, but Embla ships no dialog component. | Chrome 134 added `closedby`; MDN support and Safari/Firefox behavior must be checked. It is not needed for dialog basic semantics. | Optional enhancement | Useful for native dialog UX. `none`, `closerequest`, and `any` have different dismissal behavior. Test ESC, pointer backdrop, focus restoration, and nested popovers. |
| [popover hint](https://chrome.dev/css-wrapped-2025/#popover-hint) / [MDN](https://developer.mozilla.org/docs/Web/HTML/Global_attributes/popover) | Tooltip, preview, and hovercard candidates. | Chrome status is listed in the roundup; cross-engine support and `interestfor` pairing require MDN/spec verification. | Future candidate | Hint popovers can coexist with auto/manual popovers. Do not add an Embla tooltip wrapper before touch, hover, focus, dismissal, and accessible-name behavior are designed. |
| [Customizable select](https://chrome.dev/css-wrapped-2025/#customizable-select) / [MDN](https://developer.mozilla.org/docs/Learn_web_development/Extensions/Forms/Customizable_select) | Existing `form.css` native `<select>` styling. | Partial and evolving support. Dropdown mode must be tested separately from listbox mode. Unsupported values must be ignored safely. | Adopt now | Issue [#65](https://github.com/thorbeck/embla/issues/65) owns this implementation; audit scope is evidence only. Preserve native form semantics and rich-option limits. |
| [::scroll-marker and ::scroll-button](https://chrome.dev/css-wrapped-2025/#scroll-marker-button) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-button) | Potential native carousel/data-presentation primitive; no Embla carousel exists. | Chrome implementation has partial values. Cross-engine support is limited; not a baseline requirement. | Future candidate | Browser-generated controls can reduce JavaScript. Keyboard, role, accessibility, motion, and direction semantics need explicit verification. |
| [scroll-target-group](https://chrome.dev/css-wrapped-2025/#scroll-target-group) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-target-group) | Navigation and table-of-contents patterns. | Chromium-only/partial support must be confirmed by MDN in all target engines. | Optional enhancement | Progressive enhancement can turn existing anchor lists into scroll markers. Preserve ordinary anchors and `:target-current` fallbacks. |
| [Anchored container queries](https://chrome.dev/css-wrapped-2025/#anchored-container-queries) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Anchor_positioning/Using) | Overlay positioning and token-dependent component presentation. | Newly shipped Chrome capability; verify Firefox/Safari and named-fallback behavior. | Future candidate | Removes arrow/placement JavaScript only in supporting engines. Test fallback selection, directions, clipping, top layer, and viewport movement. |
| [Interest invokers](https://chrome.dev/css-wrapped-2025/#interest-invokers) / [MDN](https://developer.mozilla.org/docs/Web/API/Popover_API/Using_interest_invokers) | Hover/focus previews and tooltips. | Chrome 2025-era implementation; cross-engine support is not uniform. | Future candidate | Native interest/delay semantics are useful but touch and assistive-technology behavior may differ. No polyfill or wrapper is justified until a concrete component owns the need. |
| [Scroll-state queries](https://chrome.dev/css-wrapped-2025/#scroll-state-queries) / [MDN](https://developer.mozilla.org/docs/Web/CSS/CSS_conditional_rules/Container_scroll-state_queries) | Sticky/surface/layout state and scroll containers. | Chrome 133 shipped initial support; Firefox/Safari support must be verified. | Optional enhancement | Useful for visual state only. Unsupported browsers retain ordinary layout. Test stuck, snapped, and scrollable states and forced/reduced motion. |
| [Tree counting functions](https://chrome.dev/css-wrapped-2025/#tree-counting-functions) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sibling-index) | Simple staggered presentation or Storybook demos. | `sibling-index()` and `sibling-count()` are experimental in multiple engines. | Optional enhancement | Low semantic risk but no Embla behavior currently depends on element counts. Use CSS fallbacks, not JS mirroring. |
| [`Element.scrollIntoView()` container](https://chrome.dev/css-wrapped-2025/#scrollintoview-container) / [MDN](https://developer.mozilla.org/docs/Web/API/Element/scrollIntoView) | Router navigation and nested scroll containers. | Verify the `container: nearest` option across target engines. | Future candidate | Can reduce broad page scrolling in nested scrollers. Preserve default behavior when unsupported and test hash navigation/focus. |
| [Nested View Transition Groups](https://chrome.dev/css-wrapped-2025/#nested-view-transition-groups) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Properties/view-transition-group) | Router or state transition presentation. | Chrome-specific extension; verify cross-engine support. | Future candidate | Useful for clipping/3D transitions only. Motion remains optional and must respect reduced-motion. |
| [DOM state-preserving move](https://chrome.dev/css-wrapped-2025/#dom-state-preserving-move) / [MDN](https://developer.mozilla.org/docs/Web/API/Element/moveBefore) | Stateful custom-element DOM moves. | Chrome 133 shipped `moveBefore`; Firefox/Safari support is not assumed. | Future candidate | Valuable only if a reusable component can move live nodes. It must be feature-detected and fall back to ordinary DOM insertion. |
| [Advanced `attr()`](https://chrome.dev/css-wrapped-2025/#advanced-attr-function) / [MDN](https://developer.mozilla.org/docs/Web/CSS/attr) | Typed public attributes and dynamic visual APIs. | Typed values are limited by engine support and syntax; verify fallback behavior. | Optional enhancement | Can remove CSS duplication for typed attribute-driven presentation. Invalid values and custom-property fallback must be tested. |
| [`ToggleEvent.source`](https://chrome.dev/css-wrapped-2025/#toggleevent-source) / [MDN](https://developer.mozilla.org/docs/Web/API/ToggleEvent/source) | Popover/dialog/details trigger identification. | Chrome support; verify Firefox/Safari. | Future candidate | Useful for source-aware overlays, but redundant for many consumers. No API addition until a native overlay primitive exists. |
| [text-box features](https://chrome.dev/css-wrapped-2025/#text-box-features) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box) | Typography and button/heading alignment. | Chrome support; Firefox/Safari support must be checked. | Optional enhancement | Improves optical alignment in supporting engines. Preserve normal line metrics and test font-family/size combinations. |
| [`shape()`](https://chrome.dev/css-wrapped-2025/#shape-function) / [MDN](https://developer.mozilla.org/Web/CSS/basic-shape/shape) | Decorative surface/corner patterns only. | Limited cross-engine support; verify spec and MDN. | Not relevant | Complex decorative shapes are consumer-owned, not a foundation or semantics need. |
| [`if()`](https://chrome.dev/css-wrapped-2025/#if-statements) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/if) | Potentially concise token or media/style branching. | Early, limited support; exact `style()` behavior is engine-sensitive. | Future candidate | Do not replace established CSS with an experimental single-property condition while readability and support differ. |
| [Custom functions](https://chrome.dev/css-wrapped-2025/#custom-functions) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Custom_functions_and_mixins/Using_custom_functions) | Possible CSS utility reuse. | Chrome 2025-era support; verify Firefox/Safari. | Future candidate | Package styles currently favor literal fallbacks. Custom functions could hide dependency and debugging cost; evaluate after stable browser support evidence. |
| [Expanded range syntax](https://chrome.dev/css-wrapped-2025/#expanded-range-syntax) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Containment/Container_size_and_style_queries) | Range-based style/media/container conditions. | Chrome support; cross-engine support and style-query ranges must be verified. | Optional enhancement | Useful for data and layout components but not a current requirement. Prefer readable regular queries when equivalent. |
| [stretch sizing](https://chrome.dev/css-wrapped-2025/#stretch-sizing-keyword) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Properties/width) | Layout primitives and controls. | Verify `stretch`/`-webkit-fill-available` behavior and Safari support. | Adopt now | Candidate for replacing fragile sizing declarations when no existing behavior depends on them. Test shadow hosts, grid/flex items, and sizing containment. |
| [corner-shape](https://chrome.dev/css-wrapped-2025/#corner-shape) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape) | Decorative radii and visual defaults. | Limited cross-engine support; it remains a visual enhancement. | Optional enhancement | No public token churn. Add only if a documented consumer example benefits. Preserve normal `border-radius` fallbacks. |

## CSS Wrapped 2026: 33 entries

| Capability | Embla relevance | Support and constraints (2027-01-02) | Disposition | Value, risk, and verification |
| --- | --- | --- | --- | --- |
| [`[focusgroup]`](https://chrome.dev/css-wrapped-2026/#focusgroup) / [spec explainer](https://open-ui.org/components/scoped-focusgroup.explainer/) | Toolbar, tabs, radiogroup, menu, or future composite components. | Chrome feature status is listed in the 2026 roundup; verify the final syntax and Firefox/Safari support. | Future candidate | Removes roving-tabindex JavaScript only when semantics and memory behavior are correct. Test Tab/arrow navigation, nested groups, Shadow DOM, ARIA inference, and unsupported fallbacks. |
| [Customizable select listbox](https://chrome.dev/css-wrapped-2026/#customizable-select-listbox) / [MDN](https://developer.mozilla.org/docs/Learn_web_development/Extensions/Forms/Customizable_select_listboxes) | Existing native form `<select>` styling. | Dropdown support does not prove listbox support. CSSWG detection issue 14915 remains relevant; use a named capability or real-behavior test only after verification. | Adopt now | Issue [#66](https://github.com/thorbeck/embla/issues/66) owns this implementation. Preserve single/multiple native selection and rich option fallback. |
| [Overscroll for non-scrollable containers](https://chrome.dev/css-wrapped-2026/#respect-overscroll-behavior-on-non-scrollable-scroll-containers) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior) | Dialog/backdrop, scroll containers, and overlays. | Chrome 144-era change; verify Firefox/Safari behavior and non-scrollable scroll container semantics. | Adopt now | Low-risk CSS-only enhancement, but it must not block page or nested scroller behavior. Test modal scroll lock and wheel/touch chaining. |
| [Scroll-triggered animations](https://chrome.dev/css-wrapped-2026/#scroll-triggered-animations) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Animation_triggers/Using_scroll-triggered_animations) | Optional motion in stories or future components. | Syntax and engine support are evolving; verify against shipped implementations and specs. | Future candidate | Avoid package-wide animation behavior. Any adoption must use reduced-motion fallbacks and not convey essential state. |
| [`@scroll-state scrolled`](https://chrome.dev/css-wrapped-2026/#scroll-state-scrolled-support) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Conditional_rules/Container_scroll-state_queries) | Hidey bars and directional scroll affordances. | Chrome 144-era feature; cross-engine support and recent-scroll semantics require verification. | Future candidate | Reusable only for an existing navigation pattern. Unsupported states preserve ordinary headers. Test scroll direction, focus, and user motion preferences. |
| [Element-scoped View Transitions](https://chrome.dev/css-wrapped-2026/#element-scoped-view-transitions) / [MDN](https://developer.mozilla.org/docs/Web/API/View_Transition_API/Using_element-scoped) | Router/list reordering and scoped transitions. | Chrome 147-era API; feature-detect `startViewTransition` on `Element`, not only `document`. | Optional enhancement | Keeps transitions out of whole-page interaction and top-layer UI. Fallback to direct DOM update. Test concurrent/nested transitions and reduced motion. |
| [CSSPseudoElement objects](https://chrome.dev/css-wrapped-2026/#csspseudoelement-objects) / [MDN](https://developer.mozilla.org/docs/Web/API/CSSPseudoElement) | Pseudo-element geometry/events in components or docs. | Chrome 147/152 expansions are Chromium-specific initially; verify Firefox/Safari support. | Future candidate | Useful for pseudo-element interaction/geometry but real DOM children are safer for essential behavior. |
| [Named timeline range `scroll`](https://chrome.dev/css-wrapped-2026/#the-named-timeline-range-scroll) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/timeline-range-name) | Scroll-driven component motion. | Chrome 147-era named range; unsupported declarations must have fallback ranges. | Future candidate | Optional presentation only. Test timeline range parsing and reduced motion before any package motion API. |
| [CSS scroll-axis-lock](https://chrome.dev/css-wrapped-2026/#css-scroll-axis-lock) / [CSS Overflow draft](https://drafts.csswg.org/css-overflow-5/#scroll-axis-locking) | 2D panning surfaces or consumer application canvases. | Chrome 153-era feature; most engines do not implement it. | Consumer-owned | The library has no 2D pan surface. A consumer may opt in while native 2D scrolling remains the fallback. |
| [scroll-marker-group modes](https://chrome.dev/css-wrapped-2026/#scroll-marker-group-modes) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | Native carousel navigation semantics. | Chrome 154 added modes; older Chrome support requires placement-only fallback declarations. | Future candidate | `links` and `tabs` have materially different accessibility models. Do not infer semantics in CSS; verify keyboard/focus and cross-engine support. |
| [CSS `:navigation-source`](https://chrome.dev/css-wrapped-2026/#css-navigation-source) / [CSS Navigation draft](https://drafts.csswg.org/css-navigation-1/#navigation-source-pseudo-class) | Router cross-document view transitions and navigation states. | Chrome 156-era feature; cross-engine support must be verified. | Future candidate | Enables source-only transition styling. Unsupported browsers use default navigation. Test history and back navigation; do not depend on it for behavior. |
| [Media element state pseudo-classes](https://chrome.dev/css-wrapped-2026/#media-element-state-pseudo-classes) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Selectors) | Future media-feedback primitives or consumer player chrome. | Roundup says Chrome 158 joins Safari/Firefox for Interop 2026; verify final engine releases by audit implementation date. | Optional enhancement | Decorative cues are low-risk. Essential player state should use native media events or actual controls. Test pseudo-class support and `:has()` interaction. |
| [Single-axis scroll containers](https://chrome.dev/css-wrapped-2026/#single-axis-scroll-containers) / [CSS Overflow draft](https://drafts.csswg.org/css-overflow-3/#single-axis-scroll-container) | Tables, layout, and sticky data-presentation wrappers. | Chrome 156; declaration parsing alone is insufficient. Use named-feature detection only where the behavioral capability is required. | Adopt now | Candidate for data/table layout. Unsupported engines retain classic behavior. Test sticky headers/columns and horizontal/vertical independent axes. |
| [Anchor positioning with transforms](https://chrome.dev/css-wrapped-2026/#css-anchor-positioning-with-transforms) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Anchor_positioning/Using) | Positioning overlays next to transformed buttons/anchors. | Chrome 144 added transform-aware behavior; named-feature detection can distinguish it. | Optional enhancement | Low-risk CSS enhancement when an anchored overlay exists. Test transforms, fallback positions, clipping, top layer, and arrow direction. |
| [Column wrapping for multicol](https://chrome.dev/css-wrapped-2026/#column-wrapping-for-multicol) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-wrap) | Future article/data layouts. | Chrome 145; unsupported declarations fall back to conventional multicol. | Optional enhancement | Useful for paged articles or masonry-like reading surfaces, not core components. Test scroll snap, row gaps, and overflow. |
| [`<meta name="text-scale">`](https://chrome.dev/css-wrapped-2026/#meta-name-text-scale) / [MDN](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/text-scale) | Document-level typography foundation. | Chrome 146; opt-in HTML metadata is engine-sensitive. | Adopt now | The package can document an optional consumer meta tag rather than force it. Verify rem/em sizing and avoid fixed root text sizes. |
| [CSS `border-shape`](https://chrome.dev/css-wrapped-2026/#css-border-shape) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-shape) | Decorative custom surfaces. | Chrome support and cross-engine status must be verified; no visual parity promise. | Not relevant | It does not solve a current Embla structure or accessibility need. Keep decorative shapes consumer-owned. |
| [CSS `contrast-color()`](https://chrome.dev/css-wrapped-2026/#css-contrast-color) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/contrast-color) | Semantic token foreground resolution. | Roundup says Baseline Newly Available in 2026, but algorithm limits and paired Embla tokens remain relevant. | Optional enhancement | It may simplify dynamic consumer themes. It does not replace Embla's maintained text/surface pairs or perceptual theme decisions. Test WCAG 2 and mid-tone colors. |
| [CSS Gap Decorations](https://chrome.dev/css-wrapped-2026/#css-gap-decorations) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Gaps) | Layout, surface, grid, flex, and multicol primitives. | Chrome 149; cross-engine support must be verified. | Adopt now | Dividers replace item-border or pseudo-element workarounds. Unsupported rules leave ordinary gaps. Test wrapping, empty tracks, direction, and rule visibility. |
| [CSS `text-fit`](https://chrome.dev/css-wrapped-2026/#css-text-fit-property) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-fit) | Poster-style typography or future large headings. | Chrome 150; no cross-engine promise. | Future candidate | Size scaling can harm legibility. It is not suitable as a foundational heading default. Test minimum scale, zoom, and line breaks. |
| [`flex-wrap: balance`](https://chrome.dev/css-wrapped-2026/#css-flex-wrap-balance) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap) | Tag, button, and layout wrapping. | Chrome 150; unsupported engines keep normal wrapping. | Adopt now | Optional visual enhancement with a straightforward fallback. Test long items, min-content sizing, direction, and constrained flex rows. |
| [CSS `alpha()`](https://chrome.dev/css-wrapped-2026/#color-alpha-function) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/alpha) | Token tint and opacity ramps. | Chrome 152; cross-engine support must be verified. | Optional enhancement | Can simplify dynamic tint declarations but not replace readable semantic opacity tokens. Test color spaces and fallback values. |
| [Responsively sized iframes](https://chrome.dev/css-wrapped-2026/#responsively-sized-iframes) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/frame-sizing) | Application embeds, not package foundations. | Chrome feature plus embedded-document opt-in and origin policy. | Consumer-owned | Embla has no iframe component. Avoid owning third-party iframe sizing or cross-origin security policy. |
| [CSS `margin-trim`](https://chrome.dev/css-wrapped-2026/#css-margin-trim) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim) | Surface/card/article child margins. | Chrome 155; Safari has implementation history, Firefox support must be verified. | Adopt now | Can remove fragile first/last child CSS and preserve natural margins. Test collapsed descendants, border/padding, and nested surfaces. |
| [Named feature/at-rule `@supports`](https://chrome.dev/css-wrapped-2026/#better-feature-detection-with-at-rule-and-named-feature) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports) | Feature detection for unsupported-behavior and at-rule combinations. | Chrome 2026-era Conditional Rules 5 support; syntax support can differ. | Optional enhancement | Useful for behavioral gaps that declaration checks cannot detect. Keep ordinary `@supports` parsing first; verify named-feature availability. |
| [light-dark() image values](https://chrome.dev/css-wrapped-2026/#css-light-dark-with-image-values) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | Scheme-aware background art and images. | Chrome support; cross-engine support and local `color-scheme` behavior must be checked. | Optional enhancement | The package already uses `light-dark()` for color tokens. Image support is useful in surfaces/docs but not core component behavior. |
| [`AnimationEvent.animation`](https://chrome.dev/css-wrapped-2026/#animationevent-animation) / [MDN](https://developer.mozilla.org/docs/Web/API/AnimationEvent/animation) | Event inspection for future motion or loading components. | Roundup says Baseline Newly Available. Verify Firefox/Safari and pseudo-element behavior. | Optional enhancement | Directly identifies the Animation object. Only adopt if it replaces event filtering or pseudo-element code. |
| [OpaqueRange](https://chrome.dev/css-wrapped-2026/#the-opaquerange-interface) / [explainer](https://github.com/MicrosoftEdge/MSEdgeExplainers/blob/main/OpaqueRange/explainer.md) | Rich native text input/highlight/autocomplete primitives. | Chromium 152; proposal/implementation status elsewhere is unknown. | Future candidate | Valuable for an existing rich-input need, not ordinary `<input>` styling. Feature-detect and preserve native selection, undo, form, and autocomplete behavior. |
| [CSS `random()`](https://chrome.dev/css-wrapped-2026/#css-random) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/random) | Decorative/generated layouts only. | Chrome feature; cross-engine support and determinism need verification. | Not relevant | Random visual output undermines Embla's predictable defaults. Keep application-specific if ever needed. |
| [`revert-rule`](https://chrome.dev/css-wrapped-2026/#the-revert-rule-keyword) / [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/revert-rule) | Cascade debugging and consumer CSS overrides. | Roundup says Baseline Newly Available. Verify final cross-engine support before documenting a package pattern. | Optional enhancement | Can simplify rule fallback but may make override debugging harder. Add examples only after testing cascade layers and inline rules. |
| [Out-of-order HTML streaming](https://chrome.dev/css-wrapped-2026/#out-of-order-streaming) / [HTML spec template element](https://html.spec.whatwg.org/multipage/syntax.html#the-template-element) | Server streaming, not a client component primitive. | Chrome feature plus server markup protocol; cross-engine support must be verified. | Consumer-owned | No Embla runtime or server adapter should own streaming. Reusable markup may remain consumer/application-owned. |
| [Renewed HTML insertion/streaming methods](https://chrome.dev/css-wrapped-2026/#renewed-html-insertion-streaming-methods) / [DOM spec](https://dom.spec.whatwg.org/) | Streaming DOM/router content updates. | Verify named APIs and browser support before referencing. | Future candidate | Potentially useful with streaming HTML, but the Embla router may require no change. Test state preservation and script/template behavior. |
| [HTML-in-Canvas](https://chrome.dev/css-wrapped-2026/#html-in-canvas) / [HTML Canvas proposal](https://html.spec.whatwg.org/multipage/canvas.html) | Application canvas text/UI rendering. | Emerging proposal/implementation, not an Embla component need. | Consumer-owned | Do not add canvas abstractions or replace Shadow DOM/native controls. Feature-detection and accessibility remain consumer-owned. |

## Additional relevant capabilities

These entries extend issue 64 beyond the named roundup lists.

| Capability | Embla relevance | Support and constraints (2027-01-02) | Disposition | Verification and risk |
| --- | --- | --- | --- | --- |
| [Native `<dialog>`](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) | Future overlay component or reset behavior. | Baseline dialog semantics vary; closedby, light dismiss, and top-layer styling remain partially advanced. | Future candidate | Test modal/non-modal modes, focus, ESC, backdrop, return value, nested popovers, and actual Safari. |
| [Popover API](https://developer.mozilla.org/docs/Web/API/Popover_API) | Future tooltip/menu/hovercard components. | Baseline/popover events are broader than declarative invoker features. | Future candidate | Test show/hide/toggle, source, nested popovers, focus, top layer, and unsupported fallback. |
| [Declarative Commands](https://developer.chrome.com/blog/command-and-commandfor) | Native trigger wiring for dialog/popover. | Chrome implementation plus Invoker Commands support; other engines require MDN verification. | Future candidate | Preserve native buttons and JS fallback. Test custom commands and Shadow DOM ID targeting. |
| [Anchor positioning](https://developer.mozilla.org/docs/Web/CSS/Guides/Anchor_positioning/Using) | Anchored overlays and position fallback. | Baseline status should not substitute for engine-specific fallback behavior. | Optional enhancement | Test fallback flips, direction, clipping, top layer, viewport resize, and transform changes. |
| [CSS Custom Highlight API](https://developer.mozilla.org/docs/Web/CSS/Custom_highlight_API) / [`Highlight`](https://developer.mozilla.org/docs/Web/API/Highlight) | Rich input highlighting or search feedback. | Cross-engine support must be checked. OpaqueRange adds input-value support but remains limited. | Future candidate | Test text selection, dynamic updates, forced colors, and native input behavior. |
| [View Transition API](https://developer.mozilla.org/docs/Web/API/View_Transition_API) | Router and dynamic list transitions. | Same-document support is broader than element-scoped/cross-document extensions. | Optional enhancement | Feature-detect; direct DOM update remains fallback. Test navigation history and reduced motion. |
| [Scroll-driven animations](https://developer.mozilla.org/docs/Web/CSS/Guides/Scroll-driven_animations) | Optional motion in layout/data surfaces. | Newly available in some engines; cross-engine support must be dated per MDN/spec. | Future candidate | No automatic scroll effects. Test reduced motion and unsupported declaration fallback. |
| [CSS `:has()`](https://developer.mozilla.org/docs/Web/CSS/:has) | Existing form choice and component descendant styling. | Baseline; Embla already uses it for disabled choice rows. | Already used | Recheck browser performance, supported selectors, Shadow DOM scope, and CSS invalidation only if use expands. |
| [CSS `color-mix()`](https://developer.mozilla.org/docs/Web/CSS/color-mix) | Consumer theme tinting and possible token derivation. | Cross-engine support is established but exact color-space behavior is nuanced. | Optional enhancement | Prefer maintained paired Embla tokens over ad hoc mixing. Test contrast and explicit theme overrides. |
| [Container queries](https://developer.mozilla.org/docs/Web/CSS/CSS_containment/Container_queries) | Layout/surface responsiveness and component internals. | Baseline widely; named/scroll/anchored variants are newer. | Already used | Existing Embla layout uses intrinsic reflow. Audit consumer-like container needs before adding container wrapper APIs. |
| [Popover/details keyboard/light-dismiss patterns](https://developer.mozilla.org/docs/Web/HTML/Element/details) | Disclosure and future navigation primitives. | Native `<details>` semantics are established; new source/dismiss APIs vary. | Optional enhancement | Native `<summary>` should remain authoritative. Test keyboard, nested disclosure, animation, and no-JS fallback. |
| [Native form validation and constraint APIs](https://developer.mozilla.org/docs/Learn_web_development/Extensions/Forms/Form_validation) | `form.css`, native controls, future validation feedback. | Foundation support is established; styling pseudo-classes and user-interaction states vary. | Already used | Preserve native `invalid`, `aria-invalid`, submission, reset, labels, and assistive text. Test real browser validation and forced colors. |

## Repository discrepancies and decisions

1. Embla already documents the modern-policy ownership boundary; the audit
   should preserve that boundary, not reinterpret WebKit or Baseline as a
   guarantee.
2. Embla has native form CSS but no custom select wrapper. Any dropdown/listbox
   implementation must remain in issues 65/66.
3. Embla has no overlay component. Dialog, popover, invoker, interest, and
   anchor features should not create wrappers without a reusable behavioral need.
4. Existing reset CSS already includes modern text wrapping and
   `interpolate-size`; the audit should test removability and avoid duplicating
   them in separate component CSS.
5. The layout and surface CSS are small and native; add Gap Decorations or
   margin trimming only through optional visual rules with clear fallbacks.
6. The router has no documented view-transition contract. Any adoption needs a
   dedicated owner decision and accessibility/reduced-motion acceptance criteria.
7. No audit entry may add a package runtime or compatibility subsystem solely
   for wider browser coverage.

## Prioritized issue-ready scopes

### P0: Evidence and low-risk CSS foundations

Objective: implement a small set of already-supported or low-risk optional
enhancements and remove obsolete workarounds.

Requirements:

- Document text-scale opt-in and ensure fixed root font sizes do not defeat it.
- Consider named feature gates for behavioral CSS, not declaration-only checks.
- Evaluate `margin-trim`, `flex-wrap: balance`, Gap Decorations, overscroll,
  stretch sizing, and existing reset size/wrapping rules in isolation.
- Add no package script or dependency.
- Preserve forced colors, reduced motion, zoom, and native semantics.

Dependencies: issue 63; this audit.

Acceptance: source and browser evidence, CSS fallbacks, unit/browser coverage,
Storybook examples where visual behavior is meaningful, and package checks.

### P1: Native dialog and popover primitives

Objective: decide whether Embla needs reusable overlay components.

Requirements:

- Define native markup, trigger, dismissal, focus, source, top-layer,
  accessibility, and Shadow DOM contracts before code.
- Evaluate dialog, popover, invoker commands, light dismiss, interest invokers,
  and anchor positioning together.
- Keep polyfills and wider-coverage behavior in consuming projects.

Dependencies: issue 63; this audit; owner decision on component scope.

Acceptance: a component contract or explicit decision not to ship one, real
browser tests, accessibility checks, and no JS behavior for native semantics.

### P1: Native form enhancements

Objective: keep native form styling and select behavior authoritative.

- Issue 65 owns customizable dropdown selects.
- Issue 66 owns customizable single/multi listboxes.
- This audit scope is complete only through evidence, references, and exclusion
  of select behavior from other follow-up issues.

Acceptance: existing select implementation remains native; no duplicate audit
scope or wrapper/API work.

### P2: Native layout, surface, and data-presentation opportunities

Objective: add only optional CSS patterns that have no runtime abstraction.

Requirements:

- Evaluate Gap Decorations, margin trimming, single-axis scrolling, multicol
  wrapping, and intrinsic layout behavior.
- No sticky/table component unless a reusable stable need is established.
- Keep consumer-specific data presentation outside Embla.

Dependencies: P0 evidence and browser verification.

Acceptance: documented token/hooks, unsupported fallbacks, real-browser layout
tests, and no public API without a demonstrated need.

### P2: Router and navigation native transitions

Objective: add optional, capability-dependent router motion.

Requirements:

- Evaluate same-document and element-scoped view transitions.
- Feature-detect and update DOM directly when unsupported.
- Preserve ordinary navigation, history, focus, and reduced-motion behavior.

Dependencies: owner decision on router transition semantics.

Acceptance: Storybook coverage, real Chromium/Firefox/WebKit behavior,
actual-Safari verification when relevant, and no mandatory runtime transition.

### P3: Motion and advanced CSS candidates

Objective: keep experimental and potentially intrusive capabilities out until
a concrete need exists.

Candidates: scroll-triggered animations, scroll-state scrolled, named timeline
range scroll, pseudo-element objects, text-fit, CSS random(), and custom
functions/mixins.

Acceptance: no implementation unless each candidate passes relevance, native
semantics, feature detection, browser support, accessibility, and reduced-motion
review.

### P3: Text, media, streaming, and canvas capabilities

Objective: assign application-specific or future primitive ownership.

Requirements:

- Keep HTML-in-Canvas, iframe sizing, out-of-order streaming, and OpaqueRange
  out of package foundations unless a stable Embla need appears.
- Revisit media pseudo-classes only for a concrete native media primitive.
- Revisit streaming DOM APIs only with a router/data integration decision.

Acceptance: explicit “consumer-owned” or future-candidate documentation,
recorded support evidence, and no speculative wrapper or runtime.

## Verification checklist for the next session

- [ ] Confirm the exact Chrome, Firefox, Safari, and MDN/Spec status for every
  adopt-now or future-candidate recommendation at implementation time.
- [ ] Use real Chromium, Firefox, and WebKit for behavior tests; distinguish
  Playwright WebKit from actual Safari.
- [ ] Record actual-Safari limitations for platform accessibility and top-layer
  behavior before release.
- [ ] Run unit, browser, consumer, package, lint, Storybook, and package checks
  for any future implementation scope.
- [ ] Keep issue 64 itself free of source behavior, package exports, and runtime
  dependencies.
