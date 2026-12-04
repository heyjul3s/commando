# AGENTS.md

## Project overview

Commando is a component library and design system showcase.

The project prioritises simplicity, visual consistency, accessibility and maintainability. It is not intended to replicate the scale or complexity of an enterprise design system.

## Repository structure

- `src/main.tsx` mounts the React app. `src/app/` composes the features, wires their providers, and owns the global palette shortcut and theme handling.
- `src/features/command-palette/` contains the dialog, search and command list, palette state, and filtering utilities. `src/features/workspace-preview/` contains the workspace UI, command selection, and recent history.
- `src/shared/` holds the command catalogue, input and storage constants, storage helpers, and Zustand selector utilities. `src/styles.css` holds global styles and theme tokens.
- `src/docs/` contains design-system MDX pages. Component stories and usage docs live in colocated `stories/` directories. `.storybook/` configures Storybook, and `plop-templates/` contains story scaffolding.
- `tests/` contains Playwright app and theme scenarios, selectors, locators, and helpers. `.github/workflows/` contains CI and GitHub Pages deployment configuration.

## Development environment

Commando uses React and TypeScript with Vite, Zustand for feature state, CSS Modules for component styles, and Storybook for the component showcase.

- Use `nvm use` to select Node.js 24.15.0 from `.nvmrc`. Enable Corepack with `corepack enable`, then install with `pnpm install`. The `packageManager` field pins pnpm 11.0.9. CI uses `pnpm install --frozen-lockfile`.
- Use `pnpm dev` for the app on port 5173 and `pnpm storybook` for Storybook on port 6006.
- Use `pnpm build` for the production app, `pnpm preview` to serve that build locally, and `pnpm build-storybook` for static Storybook output.
- Use `pnpm generate:stories` to scaffold component stories with Plop.

## Architecture

The following describes the current architecture. Preserve existing boundaries unless an architectural change has been explicitly approved. Existing implementation patterns should not be interpreted as requirements to introduce equivalent coupling or abstractions elsewhere.

- Compose the command palette and workspace preview in `src/app/`. Use each feature's `index.ts` for its top-level component and its `store/index.ts` for store access across features. Existing feature hooks use the other feature's store hooks to coordinate command selection and palette state.
- Keep rendering and markup in component TSX files, component-specific styling in colocated `*.module.css` files, and state subscriptions and event handlers in colocated hooks where the component already follows that pattern.
- Keep feature state and actions in the owning feature's `store/`. Feature providers scope Zustand stores, and store hooks expose selectors to consumers. The app theme provider owns appearance preferences and applies the resolved theme to the document.
- Keep feature-independent constants and helpers in `src/shared/`. The app and Storybook both load `src/styles.css` for the BrowserUX reset and light and dark theme tokens. Storybook uses the app providers with theme persistence disabled.

## Implementation workflow

- Inspect relevant existing implementations and decision records before making changes.
- Reuse established patterns where appropriate.
- Identify affected components, styles, stories and tests.
- Avoid unrelated refactoring, formatting or cleanup.
- Preserve unrelated working tree changes.
- Surface conflicting requirements or architectural concerns before proceeding.
- Do not resolve significant design or architectural uncertainties through undocumented assumptions.

## Coding conventions

- Follow existing repository conventions.
- Prefer simple, explicit implementations.
- Avoid premature abstraction and unnecessary dependencies.
- Preserve existing public APIs unless changes have been approved.
- Keep changes focused on the requested task.
- Prefer native browser capabilities where appropriate.

## Design system

- Consume established design tokens where applicable.
- Avoid introducing arbitrary visual values where suitable tokens exist.
- Follow established component API and composition patterns.
- Consider all relevant interaction states.
- Do not independently change the established visual language.

## Accessibility

- Prefer semantic HTML.
- Support keyboard interaction.
- Provide appropriate accessible names, roles and states.
- Preserve visible focus indicators.
- Consider reduced-motion preferences where applicable.

## Storybook

- Maintain stories alongside component changes.
- Follow established story organisation and naming conventions.
- Document relevant variants, states and usage patterns.
- Include behavioural verification where appropriate.

## Testing and verification

- Select verification checks proportionate to the scope and risk of the change.
- Run relevant component, interaction and accessibility tests when modifying component behaviour or presentation.
- Run the full verification suite when changes affect shared infrastructure, design tokens or multiple components.
- Do not bypass failing checks or disable safeguards without approval.
- Run `pnpm exec playwright install` to provision the browsers used by Vitest and Playwright.
- Use `pnpm test --run` for the Vitest suite. Colocated source tests run in jsdom with Testing Library available. The `storybook` project runs stories in Chromium, including interaction and accessibility checks.
- Use `pnpm test:playwright` for app and theme scenarios in Chromium, Firefox, and WebKit. The Playwright configuration starts Vite on port 5173 and can reuse an existing local server.
- Use `pnpm lint` for Stylelint, Oxlint, Markuplint, Prettier, and TypeScript checks. Use `pnpm build` and `pnpm build-storybook` to verify the production builds.
- The Husky pre-commit hook runs lint-staged, which applies relevant checks and fixes to staged files and runs related Vitest tests for staged source. GitHub Actions runs Playwright and builds the app and Storybook.

- Run relevant checks before reporting completion.
- Do not modify tests solely to accommodate incorrect implementation.
- Report failed, skipped or unavailable checks.
- Do not claim successful verification without execution.

## Change management

Obtain approval before:

- Changing architectural boundaries.
- Introducing or removing dependencies.
- Changing public component APIs.
- Altering the design token architecture.
- Materially changing the visual direction.
- Removing or weakening existing accessibility, testing or code quality safeguards.
- Introducing new components or functionality outside the agreed task.
- Expanding the agreed scope.

Routine implementation decisions may be made autonomously within established constraints.

## Decision records

Significant design and engineering decisions are maintained in `docs/decisions/`.

- Distinguish the origin of a proposal from the authority approving it.
- Human approval of an AI-originated recommendation does not make it a human-originated decision.
- Record significant human revisions, objections and constraints where they influence the resulting decision.
- Consult relevant decision records before making changes.
- Do not silently contradict established decisions.
- Propose updates when existing decisions require reconsideration.
- Distinguish human-originated decisions, AI-originated recommendations and collaboratively developed decisions.
- Record alternatives, rationale and accepted trade-offs where significant.
- Distinguish confirmed decisions from proposals and unresolved questions.
- Do not fabricate human reasoning, contributions or approval.
- Do not retrospectively attribute AI-generated decisions to the human contributor.
- Use the Unified Decision Record (UDR) template in docs/decisions/TEMPLATE.md when documenting significant decisions. - Use sequentially numbered, descriptive Markdown filenames in macro case.

## Completion reporting

When completing a task, report:

- Changes made.
- Verification performed.
- Outstanding issues or limitations.
- Deviations from the agreed approach.
- Significant decisions requiring human review.
