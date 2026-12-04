# SPEC-0001 — Design foundations

- **Created:** 2026-12-04
- **Updated:** 2026-12-04
- **Status:** Complete

## Objective

Establish the shared CSS foundations for Commando. Apply the foundations to the existing component inventory so the app and Storybook use the same tokens, theme mappings and base styles. Preserve existing interactions and theme behaviour through the migration.

## References

- [Project definition](../PROJECT.md)
- [UDR-0001 — Token architecture](../decisions/01_DESIGN_TOKEN_ARCHITECTURE.md) and [UDR-0002 — Token categories](../decisions/02_DESIGN_TOKEN_CATEGORIES.md)
- [UDR-0003 — Visual direction](../decisions/03_DESIGN_VISUAL_DIRECTION.md) and [UDR-0004 — Colour system](../decisions/04_DESIGN_COLOUR_SYSTEM.md)
- [UDR-0005 — Typography](../decisions/05_DESIGN_TYPE_SYSTEM.md), [UDR-0006 — Spacing](../decisions/06_DESIGN_SPACING_SYSTEM.md), and [UDR-0007 — Radius](../decisions/07_DESIGN_RADIUS_SYSTEM.md)
- [UDR-0008 — Elevation](../decisions/08_DESIGN_ELEVATION_SYSTEM.md) and [UDR-0009 — Motion](../decisions/09_DESIGN_MOTION_SYSTEM.md)
- [UDR-0010 — Token naming](../decisions/10-DESIGN_TOKEN_NAMING.md), [UDR-0011 — Stylesheet architecture](../decisions/11_DESIGN_STYLESHEET_ARCHITECTURE.md), and [UDR-0012 — Theme integration](../decisions/12_DESIGN_THEME_INTEGRATION.md)
- [UDR-0013 — Original palette integration](../decisions/13_DESIGN_ORIGINAL_PALETTE_INTEGRATION.md)

## Scope

### In scope

- The shared stylesheet entry point, cascade layers, token definitions, light and dark mappings, base styles and self-hosted Manrope.
- Migration of existing component and Storybook styles where they consume foundation values, depend on the old root scale, or require cascade and theme integration.
- Updating Storybook foundation and token documentation to reflect the shipped conventions and show live examples in both themes.

### Out of scope

- New components, themes, features, styling dependencies or token-generation tooling.
- Component API or interaction redesign, extensive Storybook restructuring, and expressive motion experiments.
- Comprehensive token scales, semantic spacing and radius scales, final shadow primitives, and exact easing curves or motion assignments beyond what the accepted records establish.

## Requirements

- **REQ-01** Use native CSS custom properties with theme-independent primitives, semantic roles and optional locally scoped component tokens. Follow UDR-0010 naming. Prefer a semantic token where a role exists. Direct primitive use and local layout values remain available under UDR-0001.
- **REQ-02** Establish the six foundational categories using the accepted values and deferrals. Map the original Commando neutrals and orange accents to the light and dark semantic roles. Use tonal layering and functional borders for elevation. Provide a selection indicator that does not rely on colour alone.
- **REQ-03** Apply the agreed relative typography and spacing scales and unitless line heights. Restore the root font size to `100%` and migrate existing `rem` declarations that depend on BrowserUX's `62.5%` root in the same change. Use the approved sizes where roles are defined and preserve intended sizing elsewhere. Self-host Manrope as a variable WOFF2 and retain the applicable font licence and copyright notices within the repository.
- **REQ-04** Keep `src/styles.css` as the shared entry point. Separate primitives, default semantic mappings, theme overrides and base styles into `src/styles/`. Use `@layer reset, tokens, base, components` in that order. Retain BrowserUX in the reset layer and integrate the colocated CSS Modules without changing React composition.
- **REQ-05** Preserve Light, Dark and System preferences, the System default, persistence, live OS updates in System mode, pre-render resolution and fallback when storage is unavailable. Synchronise `color-scheme` with the resolved theme and preserve explicit nested theme scopes. Storybook must load the same foundations with independent theme controls and isolated story overrides.
- **REQ-06** Migrate applicable existing styles and document the resulting token roles and usage. Preserve keyboard behaviour and visible focus. Verify text and meaningful control boundaries against actual surfaces. Any motion introduced must respect reduced-motion preferences and preserve functionality.

## Constraints

- Retain the existing feature boundaries, component APIs, and accessible behaviour.
- Keep the token inventory proportionate to actual use. Record significant deviations and obtain human approval where required by [AGENTS.md](../../AGENTS.md).
- Consolidate duplicated theme resolution only if it materially improves maintainability and preserves pre-render behaviour.
- Where foundation values remain undecided, retain compatible existing behaviour or defer implementation. Do not introduce speculative tokens solely to populate a foundation category.

## Implementation tasks

Work through these stages in order. Run each stage's checks and record the results before proceeding. Keep this checklist current and record significant findings, blockers, and approved deviations under Implementation notes. Resolve routine implementation details independently and seek human approval for material deviations from this specification or accepted decision records. Stop once the acceptance criteria have been addressed and report the verification results and any remaining human review in the Completion summary.

### Stage 1 — Inventory

- [x] Inventory existing token consumers, theme overrides, and legacy `rem` values in app and Storybook styles.
- [x] Verify the inventory against the source and installed BrowserUX stylesheet. Record the root migration dependency and fixture overrides.

### Stage 2 — Establish the layered foundations

- [x] Set up the shared stylesheet entry point, foundation files, and `reset, tokens, base, components` layer order. Place BrowserUX in the reset layer and integrate the CSS Modules into the components layer.
- [x] Add the accepted primitives and semantic mappings. Retain compatible behaviour where values are deferred. Add the self-hosted Manrope variable WOFF2 and retain its licence and copyright notices.
- [x] Verify that both the app and Storybook build and load the shared foundation, that declarations resolve in the intended layer order, and that Manrope loads.

### Stage 3 — Migrate tokens and root sizing

- [x] Map existing consumers to roles by intended use, including the sidebar's resting surface and the palette's active command indicator. Update the app, Storybook fixture styles, and live token samples as applicable.
- [x] Restore the root to `100%` and migrate legacy `rem` values in the same change. Account for the BrowserUX body size, use approved typography sizes where roles are defined, and preserve intended sizing elsewhere.
- [x] Verify computed sizes in the app and Storybook with default and enlarged browser font preferences. Review narrow layouts, native controls, focus, and active-option visibility and styling in both themes.

### Stage 4 — Align Storybook and documentation

- [x] Make ordinary stories follow the preview theme and scope explicit overrides to deliberate examples. Preserve the nested theme scopes in the token samples.
- [x] Update the foundation and token docs to reflect the implementation and confirm the live examples use the shipped CSS mappings.
- [x] Verify toolbar switching in the sidebar and composed stories, isolation of explicit theme overrides, and independence from the application's saved preference.

### Stage 5 — Clean up and verify for human review

- [x] Once consumers are migrated, remove superseded declarations and any temporary aliases. Check for unresolved custom property references.
- [x] Run the full checks in Verification against the resulting implementation. Record results and evidence against the acceptance criteria, including any checks that could not run.
- [x] Present the app and Storybook in both themes for the human maintainer review required by AC-06. Record the outcome, reconcile any outstanding criteria, and report final verification results.

## Acceptance criteria

- [x] **AC-01** The app and Storybook import the same layered entry point. Theme-independent primitives and theme mappings live in their specified files. Existing components use shared tokens for applicable visual roles.
- [x] **AC-02** At a browser default of 16px, the root computes to 16px in the app and Storybook preview, Manrope loads, and representative body and spacing tokens resolve to their documented reference sizes. With a larger browser font preference, those values scale and content remains usable at narrow widths.
- [x] **AC-03** Light, Dark and System work through first render, reload, OS preference changes, and unavailable storage. Computed `color-scheme` matches the resolved theme. Storybook theme controls leave the app preference untouched, and explicit story overrides stay scoped.
- [x] **AC-04** Text, meaningful control boundaries, focus indicators and interaction states satisfy applicable WCAG 2.2 AA contrast requirements against their actual rendered surfaces. Normal text achieves at least 4.5:1, large text at least 3:1, and applicable non-text visual information at least 3:1. The active command is identifiable without relying on hue alone. Theme-specific examples in Storybook reflect the actual CSS mappings.
- [x] **AC-05** Existing component, interaction and theme checks pass. Lint, type checks, and both production builds pass.
- [x] **AC-06** The migrated application and Storybook have been reviewed by the human maintainer in both themes, with no unintended visual or functional regressions. Visual refinements beyond foundation migration are deferred to subsequent specifications.

## Verification

- Run `pnpm lint`, `pnpm test --run`, `pnpm test:playwright`, `pnpm build`, and `pnpm build-storybook`. Use targeted browser assertions for migration regressions that the existing suite misses.
- Inspect computed root size, loaded font, representative token values, nested theme scopes and `color-scheme` in the app and Storybook. Check initial rendering with saved preferences and storage unavailable.
- Review the composed palette and workspace in both themes at default and enlarged browser font sizes and at a narrow viewport. Check rendered contrast, keyboard focus, active-option visibility, and state indicators in forced colours. Verify reduced-motion behaviour for any changed transitions.

## Implementation notes

The existing BrowserUX reset sets `html` to `62.5%`, so current `rem` values resolve against a 10px root with the usual 16px browser default. The accepted scales use a 16px reference root. Treat the root override and migration as one change to avoid unintended resizing.

The source inventory found 26 `rem` literals on 23 lines, covering typography, fluid heading bounds, a recent-history gap, and search-story spacing. BrowserUX also sets the body size through `--bux-font-size: 1.6rem`, which would resolve to 25.6px after the root change unless the new base styles or token mapping supersede it. In Storybook, the sidebar fixture currently defaults its wrapper to light, the header Dark story uses a preview global, and the token samples use explicit nested scopes. These findings were verified by source inspection.

Stage 2 verification passed for the TypeScript check, production app and Storybook builds, Stylelint, Oxlint on the entry points, and Prettier on the changed stylesheets and entry points. A Chromium check against both production outputs confirmed that the cascade order precedes component rules, BrowserUX is nested in the reset layer, the base surface token resolves, and the local Manrope Latin variable font loads. Moving the shared CSS import ahead of component imports was necessary to establish the layer order in the bundled app. The root still computes to 10px at the browser default. Its migration and the remaining legacy token consumers are Stage 3 work. Full test suites and manual two-theme verification are scheduled in the later stages.

The light-mode review surfaced BrowserUX defaults painting the page grey, supplying an orange focus ring, and filling stroke-only Lucide icons. The base layer now maps the page and focus colours to the theme and preserves explicit Lucide fills of `none`. BrowserUX retains control of forced-colours focus. Both builds, CSS lint and format checks, and Chromium checks of the light-mode background, focus token, and icon fill passed in the app and Storybook. The sidebar's temporary hover-surface and accent usages remain part of Stage 3.

The sidebar's background and active marker were migrated ahead of the rest of Stage 3 in response to the light-mode review. The sidebar uses the base surface and the marker uses the primary accent. Stylelint and the app build passed, and Chromium confirmed the computed colours in both app themes.

The workspace panel colours were also migrated during the light-mode review. Both panels use the raised surface, the workspace and static history rows use the base surface, and the last-selected icon uses the selected surface and text pair. The history labels and clear control use semantic text colours. Stylelint and the app build passed. Chromium verified the panels, history row, and icon backgrounds in both app themes.

The maintainer then chose the page's base surface for both workspace panels and the sidebar brand mark's colour pair for the Last selected icon tile. These treatments use shared theme tokens in both modes.

Stage 3 restored the root to `100%`, mapped the BrowserUX body size to the body typography token, and converted legacy sizing alongside the role migration. The 760px breakpoint and the maintainer's workspace panel and icon treatments were retained. Existing overlay and shadow values remain while their replacements are deferred. The palette uses a floating surface. A distinct outline identifies the active option, and the list scrolls it into view when keyboard navigation wraps. Tracking mouse movement instead of entry prevents a stationary pointer from changing the active option when the list scrolls.

Stage 3 verification passed for both production builds, TypeScript, Stylelint, Oxlint, and all 87 jsdom tests. Chromium confirmed the app and Storybook root, body, native select sizing, and theme scheme at 16px and 20px browser font defaults in both themes. The 20px checks used a 360 × 440 viewport and verified absence of horizontal overflow. The app checks also confirmed visible focus and active-option visibility during keyboard wraparound. The hover and wraparound Playwright cases passed in Chromium, Firefox, and WebKit. Full Storybook browser tests, the full end-to-end suite, and human visual review remain for the later stages.

Stage 4 removed the sidebar fixture's default light override and retained its scoped Dark example. The header docs link to the standalone Dark story so its preview-wide override is isolated from the inline canvases. The Available Commands fixture uses the palette's floating surface. The foundations and token docs describe the layered CSS, self-hosted Manrope, relative scales, and semantic roles, with scoped samples using the shipped surface and selection tokens.

Both production builds, TypeScript, Oxlint, Prettier, and all 60 Storybook browser tests passed. The palette keyboard-selection story emitted React `act()` warnings while passing. A separate Chromium check of the built Storybook manager verified toolbar switching for the sidebar and composed workspace, isolation of the sidebar Dark example, the standalone Dark header, and computed values in both token samples. Storybook shared an origin with the app during the check, and the app's saved System preference survived toolbar changes and reload.

Stage 5 removed 15 superseded token names and mapped inverse icon text to existing Ivory and Jade primitives. The existing scrim and shadow values remain pending elevation refinement. A source scan resolved all 59 distinct custom-property references against Commando and BrowserUX declarations.

The full lint command initially failed because the shell expanded the Prettier extension list into separate globs, including extensions with no matches. Passing a single quoted glob to Prettier fixed the check. The configured Markuplint step reported one file checked. Both production builds passed, as did all 151 Vitest tests and all 42 Playwright tests across Chromium, Firefox, and WebKit. The passing Storybook keyboard-selection test still reports React `act()` warnings.

Final Chromium checks confirmed Manrope, body and native select sizes, the 24px reference spacing token, and the resolved colour scheme in the app and Storybook at 16px and 20px browser defaults. The narrow app and story canvases had no horizontal overflow. Light, Dark, System, and blocked-storage fallback were verified before React mounted. Storybook's scoped override and preference checks from Stage 4 were supplemented by a same-origin preference check against the final builds. Representative text contrast ranged from 4.91:1 to 14.66:1 and the measured control boundaries, focus rings, and selection indicators exceeded 3:1 on their adjacent surfaces. Chromium retained the search focus and selection outlines in forced colours. Existing transitions were outside the Stage 5 changes.

Following maintainer feedback, UDR-0013 restores the pre-migration LCH neutrals and orange accents through the existing primitive and semantic tokens. The palette's selected row uses a neutral fill with the existing inset outline. Functional border colours use stronger neutrals from the original palette. Component role assignments, geometry, typography, and interaction code were preserved.

The follow-up verification passed lint, both builds, all 151 Vitest tests, and all 42 Playwright tests. All 64 custom-property references resolve. Chromium verified theme persistence and first render, forced-colours outlines, and representative contrast in both themes. The lowest measured text pairing was 5.51:1 and the lowest measured functional boundary or focus pairing was 4.57:1. Fresh screenshots of the app workspace, open palette and Storybook workspace are ready for human review.

## Completion summary

- **Outcome:** The app and Storybook share the implemented design foundations and restored original palette. The maintainer accepted the foundation work.
- **Verification results:** AC-01 through AC-06 are complete. Lint, both production builds, 151 Vitest tests, and 42 Playwright tests passed after the palette retrofit. Stage 5 notes record the browser checks and warnings.
- **Outstanding issues:** No outstanding acceptance criteria for this specification.
- **Deferred work:** Component visual refinement in SPEC-0002, Storybook refinement in SPEC-0003, and demo app uplift in SPEC-0004.
- **Related commits or pull requests:** `ec092a5` (layered foundations), `6c1449e` (token and root sizing migration), `c91f4a2` (Storybook alignment), `f54eb6b` (token cleanup), and `7dae494` (original palette retrofit).

- **Authored by:** Codex
- **Reviewed by:** Human, ChatGPT
- **Approved by:** Approved
