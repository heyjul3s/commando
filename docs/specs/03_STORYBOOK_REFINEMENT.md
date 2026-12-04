# SPEC-0003 — Storybook refinement

- **Created:** 2026-12-04
- **Updated:** 2026-12-05
- **Status:** Complete

## Objective

Make Storybook easy to use as Commando's primary design-system showcase. A first-time reader should be able to find a component, understand its purpose and usage, and inspect its key states in either theme. Keep implementation and test details available for readers who need them.

## References

- [Project definition](../PROJECT.md)
- [SPEC-0001 — Design foundations](./01_DESIGN_FOUNDATIONS.md) and [SPEC-0002 — Component visual refinement](./02_COMPONENT_VISUAL_REFINEMENT.md)
- [Getting Started](../../src/docs/foundations.mdx), [Design Tokens](../../src/docs/design-tokens.mdx), [Interaction](../../src/docs/interaction.mdx), and [Accessibility](../../src/docs/accessibility.mdx)
- [Search Bar](../../src/features/command-palette/components/search-bar/stories/search-bar.mdx), [Command Palette dialog](../../src/features/command-palette/components/command-palette/stories/command-palette.mdx), and [Recent Commands](../../src/features/workspace-preview/components/workspace-recent-commands/stories/workspace-recent-commands.mdx)

## Scope

### In scope

- Storybook navigation labels and organisation across foundation, feature, and component pages.
- Documentation structure, wording, examples, links, typography, and narrow-width legibility.
- Existing story and fixture presentation where needed to make examples clear, accurate, and usable in both themes.

### Out of scope

- Production component redesign or changes to feature behaviour, token architecture, or theme preferences.
- New dependencies or a replacement for Storybook.
- Removing existing story scenarios, interaction tests, or accessibility checks as part of the editorial pass.

## Requirements

- **REQ-01** Give readers clear paths from Getting Started to token guidance, feature overviews, and component examples. Use consistent, distinct names for feature and component pages, and verify internal links wherever a title or story ID changes.
- **REQ-02** Lead each component overview with its purpose, a representative preview, and enough usage or provider context to integrate it. Surface relevant keyboard and accessibility guidance. Keep additional previews inline only where they illustrate a distinct decision or state. Link to the remaining States and Interactions stories. Component overview pages should follow a consistent editorial structure where applicable:
  - Purpose and representative example.
  - Usage and integration requirements.
  - Variants, states and composition guidance.
  - Interaction and accessibility considerations.
  - Component API and implementation references.
  - Links to detailed stories and executable interaction scenarios.
    Omit sections that provide no meaningful information for the component.
- **REQ-03** Put fixture setup, test readouts, and store details after usage guidance or link to the feature reference. Correct stale descriptions and examples against the shipped component and fixture behaviour. Keep the distinction between a highlighted command and a selected command clear.
- **REQ-04** Improve rendered prose legibility at desktop widths and make token guidance and tables fit narrow viewports. Keep long prose in a readable measure while allowing canvases and examples the space they need. Retain live light and dark token samples and the accessibility review checklist.
- **REQ-05** Preserve theme-toolbar behaviour, scoped theme examples, and fixture isolation. Retain existing executable stories and automated accessibility checks. Update affected examples to reflect the component treatments accepted in SPEC-0002.
- **REQ-06** Communicate the relationship between design foundations, semantic tokens, components and feature compositions. Explain meaningful design conventions and component usage decisions where they help readers understand or apply the system. Prefer live examples and concise guidance over duplicating internal decision records or implementation specifications.

## Constraints

- Use the existing Storybook, MDX, and colocated story structure. Keep presentation-specific styling scoped to Storybook.
- Keep the scope proportionate to the existing component inventory. Prefer concise editorial and layout changes.
- Review each stage before proceeding, maintain the checklist, and record significant findings or approved deviations. Resolve routine details independently and seek approval for material deviations.

## Implementation tasks

### Stage 1 — Navigation and page structure

- [x] Review the existing sidebar and links. Establish a consistent route from Getting Started through feature overviews to component pages. Verify updated labels and links in the rendered manager.

### Stage 2 — Component and feature documentation

- [x] Start with Search Bar, Command Palette dialog, and Recent Commands. Bring usage and representative examples forward, link to detailed scenarios, and correct stale guidance, including the Workspace overview's description of history persistence.
- [x] Apply the resulting structure across the other existing pages. Verify the edited pages against production behaviour and retain all existing story coverage.

### Stage 3 — Legibility and responsive presentation

- [x] Make the token-role reference usable at narrow widths. Review prose line length, heading hierarchy, tables, and spacing between text and examples. Check the resulting pages at desktop and mobile widths and with enlarged text.

### Stage 4 — Verification and human review

- [x] Verify the built Storybook, check links and representative stories in both themes, run the automated checks, and prepare the revised docs for review.
- [x] Record maintainer sign-off on the revised navigation and representative pages.

## Acceptance criteria

- [x] **AC-01** From Getting Started, readers can reach token guidance, both feature overviews, and each component's overview and key stories. Navigation labels identify the destination, and affected internal links resolve.
- [x] **AC-02** Each component overview explains its purpose and integration needs near the start, with a representative preview. Additional examples and maintainer details are easy to find. Documented states match the rendered examples.
- [x] **AC-03** Representative documentation, including Design Tokens, is readable at desktop and narrow viewport widths, including 320 CSS px where applicable under WCAG 2.2 AA reflow requirements. No unnecessary page-wide horizontal overflow occurs. At 200% text enlargement, prose and essential navigation remain usable. Long prose and full-width examples are sized independently. Content requiring two-dimensional presentation may use contained scrolling where appropriate.
- [x] **AC-04** Live token samples render their intended themes, ordinary stories follow the toolbar, and explicit overrides remain scoped. Existing story interactions and automated accessibility checks pass.
- [x] **AC-05** The Storybook production build and applicable lint checks pass. The maintainer reviews the revised navigation and representative pages.

## Verification

- Build with `pnpm build-storybook`, run `pnpm lint`, and run `pnpm test --run --project storybook`.
- In the built Storybook, follow the changed navigation routes and links. Compare examples and usage notes with the shipped components and fixtures.
- Inspect representative docs at desktop and 360px viewport widths and with enlarged browser text. Check keyboard navigation, visible focus, text contrast, and horizontal overflow. Verify the toolbar and scoped examples in Light and Dark.
- Verify the production Storybook under its configured deployment base path, including direct navigation to documentation pages and stories, internal links, fonts and static assets.

## Implementation notes

### Stage 1 — Navigation and baseline

Rechecked the baseline in Chromium. The manager opened Accessibility first. Search Bar rendered 17 embedded canvases, Palette Dialog 11, and Recent Commands 10. Desktop prose measured 1000px wide at 14px text and 24px line height. The 439px Design Tokens table caused page-wide overflow at both 360px and 320px. The editorial and layout stages address these findings.

Getting Started is now the entry point. Feature overviews link to all seven component guides. The sidebar groups component Overview, States, and Interactions in that order where present. The clearer titles change some direct Storybook URLs. In-Storybook links resolve relative to the manager directory and target its frame because the original query-only links could open an isolated preview.

The production Storybook build, lint, and all 60 Storybook browser tests passed. The passing palette keyboard-selection story emitted the existing React `act()` warnings. The built index retained all 13 authored MDX pages, one generated docs page, and all 60 stories. Checked all 19 internal links against the index. Chromium followed the routes from Getting Started through both feature overviews, all seven component guides, and their default stories under a local `/commando/storybook/` mount. The standalone Dark example and self-hosted Manrope also loaded at that path.

Follow-up on the navigation review replaced JSX anchors in running feature copy and guide lists with Markdown links to the same manager routes. This keeps surrounding text inline after formatting. The final Available Commands paragraph was condensed and links to Design Tokens. All 20 internal links resolve against the built index, and Chromium verified representative paragraphs and the manager destinations.

### Stage 2 — Component and feature documentation

The seven component guides lead with purpose, one representative preview, and usage. State and interaction examples remain in the sidebar and are linked from the guides. The feature overviews retain composition, store ownership, and persistence guidance. Workspace Preview now explains that its seeded story uses memory, while the demo app persists recent IDs in browser storage. The Recent Commands fixture's minimum height was removed so the example reflects its natural height.

Lint and the production Storybook build passed, along with all 60 Storybook browser tests. The passing palette keyboard-selection test emitted the existing React `act()` warnings. The ten affected Recent Commands tests passed again after the fixture adjustment. All 67 internal links resolve against the built index, which retains the same docs and story IDs. Chromium verified the nine edited pages in both themes, including their representative states and a link to an executable interaction. The narrow token-reference overflow remains Stage 3 work.

### Stage 3 — Legibility and responsive presentation

The docs stylesheet limits top-level prose to 68 characters of measure and uses relative type sizes. Component canvases retain the full content width. The token reference, Getting Started links, interaction reference, and accessibility checklist use lists that reflow instead of multi-column tables. Prose links are underlined and display a visible keyboard focus outline. Live theme sample text uses its scoped token colour and scales with the browser preference.

Chromium checked all 13 authored pages at 1100px, 360px and 320px, including 1100px and 320px with a 32px browser font default. No page-wide horizontal overflow was detected. At the normal desktop default, prose measured 653px at 16px with a 24px line height, while the Search Bar canvas retained 1000px. The narrow manager's menu and Design Tokens link were usable by keyboard at 200% text size. The light and dark samples' primary copy measured 16.68:1 and 13.35:1 contrast respectively and scaled to 32px. The Storybook build, lint and CSS checks passed, and all 60 Storybook browser tests passed during the stage.

### Stage 4 — Integrated verification

The production Storybook and app builds, lint, and all 60 Storybook browser tests passed. The palette keyboard-selection test still emitted the existing React `act()` warnings. All 67 internal routes resolve against the final index, and Getting Started remains the default entry.

Chromium loaded the built manager and direct docs and story URLs at a local `/commando/storybook/` mount. The checked JavaScript, CSS, and font assets resolved. The sidebar and workspace stories followed the toolbar. The deliberate Dark sidebar example left the next story in the toolbar theme. The token samples retained their light and dark colours independently, and the same-origin app's saved preference remained System.

Rechecked all 13 authored pages at 1100px, 360px and 320px, including 200% text at 1100px and 320px. No page-wide horizontal overflow was detected. Keyboard navigation and visible link focus worked in the 320px manager, and the sample contrast checks passed.

Available Commands now places its live state beneath the component preview, in a labeled Storybook readout. Search Bar, Command Palette and Workspace Header use the same treatment. Lint, the Storybook build and all 60 browser tests passed after the change. Chromium verified the hover readout updates and fits at 320px and 900px in Light and Dark.

## Completion summary

- **Outcome:** The maintainer signed off on the revised Storybook navigation and representative pages, including the final story readout and Search Bar focus refinements.
- **Verification results:** AC-01 through AC-05 addressed. The production Storybook build, lint and all 60 Storybook browser tests passed. All 17 Search Bar Storybook tests and Stylelint passed after the focus outline change. See Stage 4 for the integrated browser checks.
- **Outstanding issues:** The passing palette keyboard-selection test still emits the existing React `act()` warnings.
- **Deferred work:** See out-of-scope items above.
- **Related commits or pull requests:** `fd049f6` (navigation), `178d11d` (component and feature guides), `d29c55e` (responsive legibility), and `f47c197` (story readouts and focus outline).
