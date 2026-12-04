# SPEC-0002 — Component visual refinement

- **Created:** 2026-12-04
- **Updated:** 2026-12-04
- **Status:** Complete

## Objective

Refine the existing command palette and workspace components so they read as one interface in light and dark mode. Use the restored Commando palette and shared foundations to improve hierarchy, alignment, density, and visual feedback. Review the components both in isolation and together in the demo.

## References

- [Project definition](../PROJECT.md)
- [SPEC-0001 — Design foundations](./01_DESIGN_FOUNDATIONS.md)
- [UDR-0005 — Typography](../decisions/05_DESIGN_TYPE_SYSTEM.md), [UDR-0006 — Spacing](../decisions/06_DESIGN_SPACING_SYSTEM.md), and [UDR-0007 — Radius](../decisions/07_DESIGN_RADIUS_SYSTEM.md)
- [UDR-0008 — Elevation](../decisions/08_DESIGN_ELEVATION_SYSTEM.md) and [UDR-0009 — Motion](../decisions/09_DESIGN_MOTION_SYSTEM.md)

## Scope

### In scope

- Command Palette, Search Bar, and Available Commands.
- Workspace Preview, Workspace Header, Workspace Preview Sidebar, and Recent Commands.
- Typography, spacing, shape, surface hierarchy, borders, icon alignment, and relevant interaction states across the two feature compositions.
- Updates to existing stories and fixtures needed to review changed component states in context.

### Out of scope

- New components, features, themes, dependencies, or changes to public component APIs.
- Redesigning the restored palette or changing the token and stylesheet architecture.
- Broad Storybook documentation and navigation changes. Those belong to SPEC-0003.
- New breakpoints and expressive motion experiments.

## Requirements

- **REQ-01** Use existing typography, spacing, radius, and colour tokens where they express the intended role. Keep component-specific dimensions local. Seek approval for material changes to accepted foundations.
- **REQ-02** Review the dialog header, search row, and grouped results as a single composition. Refine their alignment, spacing, and hierarchy. Keep keyboard focus and the active command visually identifiable across default, filtered, and empty states. Distinguish an active option from pointer hover.
- **REQ-03** Review the workspace header, sidebar, Last selected panel, and Recent commands panel as a single composition. Make the trigger and theme control easy to find, and keep the last choice and history legible in empty, populated, and long-label states.
- **REQ-04** Preserve keyboard, pointer, focus, and theme behaviour. Ensure meaningful boundaries and states remain visible at narrow widths, with enlarged text, and in forced colours. Verify applicable contrast on the rendered surfaces.
- **REQ-05** Use review captures to agree on material visual choices before applying them broadly. Preserve the current page-matched panel surfaces and matching icon tiles as the starting point for that review.
- **REQ-06** Refine functional transitions where they improve interaction feedback, spatial continuity or comprehension. Follow the accepted motion principles and preferred duration range. Evaluate duration and easing together within actual component interactions. Preserve responsiveness, interruptibility and reduced-motion behaviour.

## Constraints

- Retain the existing 760px breakpoint unless component review identifies a demonstrated responsive layout or accessibility issue. Obtain approval before introducing additional breakpoints or materially changing responsive behaviour.
- Keep decorative elements and history rows presentational. Preserve native controls and visible focus.
- Keep changes to the agreed component inventory and review each stage before proceeding. Maintain the checklist, record significant findings, and seek approval for material deviations.

## Implementation tasks

### Stage 1 — Baseline and visual direction

- [x] Capture the assembled app and representative stories in both themes at wide and narrow viewports. Identify the highest-value changes.
- [x] Present the proposed treatments and obtain the maintainer's go-ahead for Stage 2.

### Stage 2 — Command palette

- [x] Refine the dialog, search row, and results as a composition. Verify default, filtered, empty, hover, active, and focus states in both themes.
- [x] Review the refined palette with the maintainer before the broader workspace pass.

### Stage 3 — Workspace

- [x] Fix the verified header clipping above the 760px breakpoint and add a regression test. Addressed alongside Stage 2 at the maintainer's request.
- [x] Refine the assembled workspace, including the sidebar, selected command, and history panels. Verify empty and populated history, long labels, and the narrow layout in both themes.
- [x] Review the workspace treatment with the maintainer before integrated verification.

### Stage 4 — Integrated verification and human review

- [x] Update affected story documentation, run integrated verification, and prepare both themes for review.
- [x] Record maintainer sign-off on the integrated app and Storybook in both themes.

## Acceptance criteria

- [x] **AC-01** The command palette and workspace exhibit a coherent and deliberate visual character. Typography, spacing, composition, surface hierarchy and interaction treatments are consistent across equivalent elements. The maintainer accepts the visual direction and component treatments following review in both themes.
- [x] **AC-02** The composed app and representative stories render in both themes. At narrow widths and with enlarged text, controls and key content remain visible and usable.
- [x] **AC-03** Hover, keyboard focus, the active command, and applicable disabled or empty states remain identifiable. Functional boundaries and text meet applicable contrast requirements, and forced-colours indicators remain visible.
- [x] **AC-04** Relevant automated checks and both production builds pass. The maintainer reviews and accepts the composed visuals in both themes.

## Verification

- Review app and Storybook captures in both themes at wide and narrow widths, including enlarged browser font sizes.
- Exercise keyboard and pointer use in the assembled palette and workspace. Check rendered contrast and forced colours for affected states.
- Run `pnpm lint`, `pnpm test --run`, `pnpm test:playwright`, `pnpm build`, and `pnpm build-storybook`.

## Implementation notes

SPEC-0001 is complete. The baseline for this spec is the app with the original palette restored through the shared token system.

### Stage 1 baseline

Captured the workspace with history and the open palette in the production app and corresponding Storybook stories from `7dae494`. Chromium captures covered Light and Dark at 1200 × 850 and 390 × 844 CSS px. The palette kept keyboard focus in search, showed a solid active-row outline, and had no horizontal page overflow at those widths.

- **Verified layout defect:** The workspace header clips the Theme select just above the 760px breakpoint. At 761px, the control's right edge reached 811px while the workspace frame ended at 729px. It still clipped at 820px and fit in the 900px sample.
- **Palette observations:** At 390px the dialog fills the viewport edge to edge. Its title, search input, and result row start at different insets. The search focus ring and active-row outline are present simultaneously.
- **Workspace assessment:** The fixed minimum height and bottom-aligned content in Last selected leave a large blank area and push Recent commands down on a narrow screen. The two panels use different insets and place their primary content at opposite ends of the wide composition.

### Proposed treatments for review

- **Stage 2, palette:** Add a small side gutter on narrow screens and align the title, search icon, group labels, and result icon lane to a common inset. Keep a visible search focus treatment and a distinct active-result outline. Use the existing neutral hover and selected surfaces and confirm the result in filtered and empty states.
- **Stage 3, workspace:** Let the header controls shrink or wrap when space runs out, preserving the 760px breakpoint. Align panel content toward the top and reduce excess minimum height, especially on narrow screens. Review the result with empty and full history and a long command label. Keep the page-matched panels and matching icon tiles as the baseline.
- **Motion:** Review the existing delayed opacity rule on the trigger and evaluate a transition only where an actual state change benefits from it. Check reduced motion and immediate feedback if a transition changes.

### Palette refinement and header clipping fix

The palette now uses a shared 16px inset for the title, search icon, group labels, and result icon tiles. At narrow widths it has 12px side gutters at the default browser font size. The search focus ring and active-option outline remain distinct, and the smaller search outline retains theme contrast. The header groups the trigger and Theme select so they can wrap together below the title before the existing 760px stacked layout takes over.

Chromium verified alignment, gutters, search focus, hover and active-state distinction, filtered and empty results, and focus and selection outlines in forced colours. App and Storybook captures covered 1200px and 390px in both themes. The header fits at 760px, 761px, 820px, and 900px. Both production builds and lint passed, along with 151 Vitest and 45 Playwright tests. The final header regression rerun passed in Chromium, Firefox, and WebKit. The passing palette keyboard story still emitted React `act()` warnings.

### Workspace refinement

The workspace panels use matching insets and natural height, with the Last selected content at the top. The page-matched surfaces and icon colour pairs carry through from the accepted baseline. The history list uses consistent spacing, and the clear control's label wraps independently of its icon. Header controls share a minimum height and show immediate hover feedback. The trigger's existing opacity transition was removed because its opacity had no state change.

At 390px with one history entry, the Last selected panel measured 171px high, down from the 320px baseline minimum. Chromium also verified the app and Storybook in both themes at 1200px and 390px with 16px default text, and at 360px and 761px with a 20px default. Empty, populated and full history and the long-label story remained usable. The selected-command icon can wrap onto its own line, preserving word boundaries when the 20px default leaves too little room alongside it. The sampled layouts had no horizontal document overflow, the Theme control retained a visible focus outline in forced colours, and the intermediate header still fit.

Lint and both production builds passed. The stage's full run passed 151 Vitest tests and 45 Playwright tests. After the final wrap adjustment, rebuilt app and Storybook previews passed the Chromium layout and word-wrap checks.

The workspace review surfaced BrowserUX's orange scrollbar hover colour. The shared base maps it to secondary text in each theme and keeps BrowserUX's forced-colours behaviour. The app build and CSS checks passed. Chromium confirmed the hover token on the page and palette list in both themes.

Maintainer feedback on the Last selected panel reversed the top-aligned, compact treatment. The panel again anchors its content at the bottom and uses the original insets and minimum heights. It retains the icon and label wrapping needed for enlarged text. The app and Storybook builds and CSS checks passed. Chromium verified the restored bottom insets and long-label wrapping in both themes.

The maintainer accepted the workspace treatment after the final title alignment adjustment. Single-line titles stay centred beside the icon. When a title wraps on a narrow screen, the icon aligns with the first line. Chromium, Firefox, and WebKit verified the single-line and wrapped layouts at 1200px, 640px, and 325px.

### Integrated verification

Updated the palette, workspace header, and workspace overview docs to describe the implemented narrow layouts and state indicators. Their existing stories cover the reviewed states.

Lint and both production builds passed on the integrated changes. All 151 Vitest tests, including the Storybook browser tests, and all 45 Playwright tests across Chromium, Firefox, and WebKit passed. The passing palette keyboard-selection story still emitted React `act()` warnings.

Chromium verified wide and narrow app and Storybook layouts in both themes, including 360px and 761px at a 20px browser font default. The header fit at 760px, 761px, 820px, and 900px. The palette retained distinct hover, active and focus treatments and usable filtered and empty states. The workspace covered empty, populated and full history and long labels. Sampled normal text contrast was at least 5.51:1. Measured focus, control boundaries and other non-text indicators were at least 4.57:1. Search focus, active selection and Theme control focus remained visible in forced colours. Captures are ready for maintainer review.

## Completion summary

- **Outcome:** The maintainer accepted the integrated palette and workspace refinements after reviewing the light and dark app and Storybook previews. The header clipping fix is included.
- **Verification results:** AC-01 through AC-04 are complete. Lint, both production builds, all 151 Vitest tests, and all 45 Playwright tests passed. See Integrated verification for the browser checks and the recorded React warning.
- **Outstanding issues:** No outstanding acceptance criteria for this specification.
- **Deferred work:** Storybook documentation refinement.
- **Related commits or pull requests:** `461a600` (palette refinement and header clipping), `6a62695` (workspace refinement and review fixes). Stage 4 documentation and verification notes are in the working tree.
