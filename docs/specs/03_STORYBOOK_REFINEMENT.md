# SPEC-0003 — Storybook refinement

- **Created:** 2026-12-04
- **Updated:** 2026-12-04
- **Status:** Draft

## Objective

Make Storybook easy to use as Commando's primary design-system showcase. A first-time reader should be able to find a component, understand its purpose and usage, and inspect its key states in either theme. Keep implementation and test details available for readers who need them.

## References

- [Project definition](../PROJECT.md)
- [SPEC-0001 — Design foundations](./01_DESIGN_FOUNDATIONS.md) and [SPEC-0002 — Component visual refinement](./02_COMPONENT_VISUAL_REFINEMENT.md)
- [Foundations](../../src/docs/foundations.mdx), [Design Tokens](../../src/docs/design-tokens.mdx), [Interaction](../../src/docs/interaction.mdx), and [Accessibility](../../src/docs/accessibility.mdx)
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

- **REQ-01** Give readers clear paths from Foundations to token guidance, feature overviews, and component examples. Use consistent, distinct names for feature and component pages, and verify internal links wherever a title or story ID changes.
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

- [ ] Review the existing sidebar and links. Establish a consistent route from Foundations through feature overviews to component pages. Verify updated labels and links in the rendered manager.

### Stage 2 — Component and feature documentation

- [ ] Start with Search Bar, Command Palette dialog, and Recent Commands. Bring usage and representative examples forward, link to detailed scenarios, and correct stale guidance, including the Workspace overview's description of history persistence.
- [ ] Apply the resulting structure across the other existing pages. Verify the edited pages against production behaviour and retain all existing story coverage.

### Stage 3 — Legibility and responsive presentation

- [ ] Make the token-role reference usable at narrow widths. Review prose line length, heading hierarchy, tables, and spacing between text and examples. Check the resulting pages at desktop and mobile widths and with enlarged text.

### Stage 4 — Verification and human review

- [ ] Verify the built Storybook, check links and representative stories in both themes, and run the automated checks. Record results against the acceptance criteria and present the revised docs for review.

## Acceptance criteria

- [ ] **AC-01** From Foundations, readers can reach token guidance, both feature overviews, and each component's overview and key stories. Navigation labels identify the destination, and affected internal links resolve.
- [ ] **AC-02** Each component overview explains its purpose and integration needs near the start, with a representative preview. Additional examples and maintainer details are easy to find. Documented states match the rendered examples.
- [ ] **AC-03** Representative documentation, including Design Tokens, is readable at desktop and narrow viewport widths, including 320 CSS px where applicable under WCAG 2.2 AA reflow requirements. No unnecessary page-wide horizontal overflow occurs. At 200% text enlargement, prose and essential navigation remain usable. Long prose and full-width examples are sized independently. Content requiring two-dimensional presentation may use contained scrolling where appropriate.
- [ ] **AC-04** Live token samples render their intended themes, ordinary stories follow the toolbar, and explicit overrides remain scoped. Existing story interactions and automated accessibility checks pass.
- [ ] **AC-05** The Storybook production build and applicable lint checks pass. The maintainer reviews the revised navigation and representative pages.

## Verification

- Build with `pnpm build-storybook`, run `pnpm lint`, and run `pnpm test --run --project storybook`.
- In the built Storybook, follow the changed navigation routes and links. Compare examples and usage notes with the shipped components and fixtures.
- Inspect representative docs at desktop and 360px viewport widths and with enlarged browser text. Check keyboard navigation, visible focus, text contrast, and horizontal overflow. Verify the toolbar and scoped examples in Light and Dark.
- Verify the production Storybook under its configured deployment base path, including direct navigation to documentation pages and stories, internal links, fonts and static assets.

## Implementation notes

The readability review found 17 embedded canvases in Search Bar, 11 in Command Palette dialog, and 10 in Recent Commands. At a 360px viewport in Chromium, the Design Tokens table rendered 439px wide and caused horizontal page overflow. Desktop prose reached a 1000px column at 14px text and 24px line height. Recheck these baselines against the current build before editing.

## Completion summary

- **Outcome:** Pending implementation.
- **Verification results:** Pending implementation.
- **Outstanding issues:** Pending baseline and maintainer review.
- **Deferred work:** See out-of-scope items above.
- **Related commits or pull requests:** Pending implementation.
