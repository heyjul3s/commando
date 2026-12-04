# SPEC-0004 — Demo app uplift

- **Created:** 2026-12-04
- **Updated:** 2026-12-05
- **Status:** Complete

## Objective

Make the Commando demo a visually distinctive, polished and self-explanatory example of the existing design system in use.

Demonstrate design engineering capability through deliberate composition, visual hierarchy, interaction design and motion, while retaining the simplicity of the existing command-selection experience.

A first-time visitor should be able to open the palette, find and choose a command, and see the result in the workspace. Storybook remains the primary design-system reference, while the demo demonstrates the system as an integrated experience.

## References

- [Project definition](../PROJECT.md)
- [SPEC-0001 — Design foundations](./01_DESIGN_FOUNDATIONS.md), [SPEC-0002 — Component visual refinement](./02_COMPONENT_VISUAL_REFINEMENT.md), and [SPEC-0003 — Storybook refinement](./03_STORYBOOK_REFINEMENT.md)
- [App composition](../../src/app/app.tsx), [app layout](../../src/app/app.module.css), and [workspace feature overview](../../src/features/workspace-preview/workspace-preview.mdx)
- [App end-to-end tests](../../tests/app.spec.ts) and [theme end-to-end tests](../../tests/theme.spec.ts)

## Scope

### In scope

- App-level layout, visual hierarchy, and concise guidance that helps visitors use the existing demo.
- The composed experience from initial workspace through palette opening, search, selection, and the updated workspace and history.
- Responsive presentation and integration of the refined components in light and dark mode.
- Demo-facing README changes needed to describe the shipped showcase, its links, and the role of human and AI contributions.
- App-level visual expression, including composition, decorative treatments and restrained expressive motion.
- Small, isolated visual experiments that demonstrate design engineering capability without introducing additional product functionality.

### Out of scope

- New commands, screens, routes, onboarding flows, themes, or dependencies.
- Executing command actions, adding product functionality to the workspace, or making decorative navigation interactive.
- Reworking the shared components, colour palette, or Storybook information architecture covered by earlier specifications.
- Publishing, hosting, or deployment changes.

## Requirements

- **REQ-01** Compose the accepted components and shared tokens in the existing app shell. Refine app-level spacing, hierarchy, and copy so the command trigger is easy to find and Last selected and Recent commands are easy to distinguish.
- **REQ-02** Make the demo understandable on a first visit. Keep the visible trigger and shortcut discoverable, and make the result of choosing a command apparent in the workspace. Any explanatory copy should clarify what visitors can do with the existing demo.
- **REQ-03** Preserve pointer and keyboard opening, search and selection, Escape dismissal, focus trapping and restoration, background inertness, history actions and persistence, and Light, Dark, and System preferences.
- **REQ-04** Verify the assembled workspace and palette at wide and narrow widths, including enlarged browser text. Keep the trigger, theme control, search, active result, and history controls reachable and legible in both themes.
- **REQ-05** Bring the app description and showcase links in the README into line with the delivered demo. Describe AI contributions and human decisions using the project records.
- **REQ-06** Explore app-level visual treatments that establish a distinctive identity beyond component consistency. Consider composition, graphical treatments and motion. Review alternatives with the maintainer before implementation.
- **REQ-07** Where expressive motion is introduced, follow the accepted motion principles. Preserve interaction responsiveness, readability, accessibility and reduced-motion preferences. Prefer native browser capabilities and introduce additional rendering complexity only where justified and approved.

## Constraints

- Use the restored palette and the component treatments accepted through SPEC-0002. Keep the current breakpoint unless a demonstrated layout issue requires separate approval.
- Keep changes at the app composition level where practical. Refer shared component defects or broader Storybook changes to their owning specifications.
- Verify each stage before proceeding. Maintain the checklist, record significant findings, and seek human approval for material deviations.

## Implementation tasks

### Stage 1 — Baseline and app direction

- [x] Review the demo with the refined components in both themes at wide and narrow widths. Walk through the first visit and command-selection flow. Agree on the app-level changes with the maintainer.

### Stage 2 — Apply and verify the uplift

- [x] Refine the app shell layout, presentation, and guidance within the agreed scope. Check the opening, search, selection, and return-to-workspace flow in both themes before proceeding.

### Stage 3 — Integration verification and human review

- [x] Update the relevant README sections and verify the showcase links. Run the automated and manual checks below, record results against the acceptance criteria, and present wide and narrow previews in both themes for maintainer review.

## Acceptance criteria

- [x] **AC-01** A first-time visitor can identify how to open the palette, find a command, and see the result in Last selected and Recent commands. The workspace clearly presents a demo of command selection.
- [x] **AC-02** The app composes the refined components and shared tokens consistently in both themes. Key controls and content remain visible and usable at wide and narrow widths and with enlarged text.
- [x] **AC-03** Existing keyboard, pointer, focus, history, and theme behaviours pass their regression checks. Affected controls and state indicators remain legible and keyboard accessible.
- [x] **AC-04** The README reflects the delivered demo and Storybook, and records the AI contribution. Relevant checks and production builds pass. The maintainer reviews and accepts the composed app in both themes.
- [x] **AC-05** The maintainer accepts the existing app composition with the agreed detail polish in both themes. This replaces the original criterion for a more visually distinctive composition and graphical treatment. Expressive motion is deferred.

## Verification

- Run `pnpm lint`, `pnpm test --run`, `pnpm test:playwright`, `pnpm build`, and `pnpm build-storybook`.
- In the app, exercise the existing primary flow by pointer and keyboard. Check the empty and populated workspace, filtered and empty results, selection, dismissal, and persistence after reload.
- Review wide and narrow layouts in light and dark mode at default and enlarged text sizes. Check focus visibility, applicable contrast, forced-colours indicators, and access to all key controls.
- Verify the README paths and showcase links against the published project destinations.

## Implementation notes

Use the post-refinement app as the baseline. The existing app shell composes the workspace and palette, installs the global shortcut, and makes the workspace inert while the palette is open.

### Stage 1 — Baseline and app direction

- [x] Review the demo with the refined components in both themes at wide and narrow widths.
- [x] Walk through the first-visit and command-selection experience.
- [x] Explore a small number of app-level visual directions, including composition, graphical treatments and motion where appropriate.
- [x] Review the alternatives with the maintainer and agree on the visual direction and implementation scope before proceeding.

The production app built successfully. Chromium verified Light and Dark at 1280px and 360px. In all four cases, the first-visit workspace had empty history and no horizontal page overflow. The trigger opened the palette, pointer selection updated Last selected and Recent commands, history survived reload, and shortcut opening followed by search and Enter updated the workspace and restored focus to the trigger.

The trigger and shortcut are visible on first visit. The workspace starts with Open Dashboard under Last selected and empty history. The description identifies the demo but leaves the visitor to infer what choosing a command will do. The Last selected panel has substantial empty space above its content at both widths. These are visual and editorial findings from review, with the interaction flow passing the baseline checks.

#### Directions for maintainer review

1. **Workspace showcase (recommended).** Retain the header, sidebar and two-panel layout. Add a short instruction near the trigger explaining that selection updates the workspace and history. Give the Last selected panel’s upper area a quiet command-key motif using CSS and the existing theme tokens. Bring the selected command higher on narrow screens by reducing the panel’s decorative space. Start with a static treatment. If feedback needs more emphasis, review a brief highlight on selection that respects reduced motion.
2. **Palette-first layout.** Give the trigger the main position beneath the title beside a short instruction. Bring Last selected and history closer to that entry point in a compact layout. Use tonal surfaces and a restrained accent detail for identity. This makes the first action more prominent and changes the established composition more substantially.

The maintainer declined both mockups and chose to keep the existing layout and focus on detail polish. Stage 2 starts with first-visit guidance in the existing workspace copy.

### Stage 2 — Detail polish

The existing Last selected panel copy now tells visitors how to open the command menu and where their selection will appear.

The production build and the changed file's formatting check passed. Chromium verified the guidance and the open, search, and select flow at 1280px and 360px in both themes, including 200% text at 360px. Selection updated Last selected and Recent commands, and the workspace had no page-wide horizontal overflow in the checked states.

Clear recent commands previously used the same text colour when enabled and disabled. It now uses the secondary text token while disabled. The production build and Stylelint passed. Chromium verified that the control is muted and disabled with empty history, becomes enabled after selection, and returns to its disabled state after clearing with Enter. Last selected remained visible. These checks passed at 1280px and 360px in both themes.

### Stage 3 — Integration verification and human review

The README now describes the demo flow, links to the application and Storybook, and records the AI contribution. Both published URLs returned HTTP 200. The local decision records link resolves in the repository.

Lint and both production builds passed. All 151 Vitest tests passed, including 60 Storybook tests. All 45 Playwright app tests passed across Chromium, Firefox, and WebKit. The passing Storybook keyboard-selection test retained its existing React `act()` warnings.

The Stage 2 desktop and mobile captures cover Light and Dark. In Chromium forced-colours mode at 360px, the trigger and search input had a visible outline with keyboard focus, and Escape restored focus to the trigger. These checks covered the demo flows in this spec and did not constitute a full accessibility audit.

The maintainer accepted the current detail polish and requested closure. The original visual-distinctiveness criterion was superseded by acceptance of the existing composition with detail polish. Motion remains optional future work.

## Completion summary

- **Outcome:** Complete with the existing layout, clearer first-visit guidance, and a distinct disabled history action.
- **Verification results:** AC-01 through AC-04 addressed and revised AC-05 accepted. See Stages 2 and 3 for the browser checks and build results.
- **Outstanding issues:** Existing React `act()` warnings in a passing Storybook test.
- **Deferred work:** Optional motion exploration and the items outside the agreed scope.
- **Related commits or pull requests:** Closeout changes are in the working tree.
