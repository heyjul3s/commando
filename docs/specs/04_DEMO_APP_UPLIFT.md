# SPEC-0004 — Demo app uplift

- **Created:** 2026-12-04
- **Updated:** 2026-12-04
- **Status:** Draft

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

- [ ] Review the demo with the refined components in both themes at wide and narrow widths. Walk through the first visit and command-selection flow. Agree on the app-level changes with the maintainer.

### Stage 2 — Apply and verify the uplift

- [ ] Refine the app shell layout, presentation, and guidance within the agreed scope. Check the opening, search, selection, and return-to-workspace flow in both themes before proceeding.

### Stage 3 — Integration verification and human review

- [ ] Update the relevant README sections and verify the showcase links. Run the automated and manual checks below, record results against the acceptance criteria, and present wide and narrow previews in both themes for maintainer review.

## Acceptance criteria

- [ ] **AC-01** A first-time visitor can identify how to open the palette, find a command, and see the result in Last selected and Recent commands. The workspace clearly presents a demo of command selection.
- [ ] **AC-02** The app composes the refined components and shared tokens consistently in both themes. Key controls and content remain visible and usable at wide and narrow widths and with enlarged text.
- [ ] **AC-03** Existing keyboard, pointer, focus, history, and theme behaviours pass their regression checks. Affected controls and state indicators remain legible and keyboard accessible.
- [ ] **AC-04** The README reflects the delivered demo and Storybook, and records the AI contribution. Relevant checks and production builds pass. The maintainer reviews and accepts the composed app in both themes.
- [ ] **AC-05** The assembled demo demonstrates a deliberate and visually distinctive identity beyond the individual component treatments. App-level composition, graphical treatments and any motion contribute to a coherent experience without compromising usability, accessibility or responsiveness. The maintainer accepts the visual outcome in both themes.

## Verification

- Run `pnpm lint`, `pnpm test --run`, `pnpm test:playwright`, `pnpm build`, and `pnpm build-storybook`.
- In the app, exercise the existing primary flow by pointer and keyboard. Check the empty and populated workspace, filtered and empty results, selection, dismissal, and persistence after reload.
- Review wide and narrow layouts in light and dark mode at default and enlarged text sizes. Check focus visibility, applicable contrast, forced-colours indicators, and access to all key controls.
- Verify the README paths and showcase links against the published project destinations.

## Implementation notes

Use the post-refinement app as the baseline. The existing app shell composes the workspace and palette, installs the global shortcut, and makes the workspace inert while the palette is open.

### Stage 1 — Baseline and app direction

- [ ] Review the demo with the refined components in both themes at wide and narrow widths.
- [ ] Walk through the first-visit and command-selection experience.
- [ ] Explore a small number of app-level visual directions, including composition, graphical treatments and motion where appropriate.
- [ ] Review the alternatives with the maintainer and agree on the visual direction and implementation scope before proceeding.

## Completion summary

- **Outcome:** Pending implementation.
- **Verification results:** Pending implementation.
- **Outstanding issues:** Pending baseline and maintainer review.
- **Deferred work:** See out-of-scope items above.
- **Related commits or pull requests:** Pending implementation.
