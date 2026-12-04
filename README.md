# Commando

A command palette and design system showcase built with React, TypeScript, Vite, and Zustand. Open the command menu, search the catalogue, and choose a command to see it in **Last selected** and **Recent commands**.

- [Application demo](https://heyjul3s.github.io/commando/)
- [Storybook design system and component documentation](https://heyjul3s.github.io/commando/storybook/)

## Features

- Open with `Cmd+K` / `Ctrl+K`, navigate with arrow keys, and select with Enter.
- Search by command label or group, with clear-search and empty-result states.
- Keyboard focus management and an inert background while the palette is open.
- Recent command history saved between visits.
- Light, Dark, and System themes with a saved preference.
- Storybook component previews, interaction tests, and documentation.

Commands update the demo workspace. The Theme control switches between Light, Dark, and your system preference.

## AI-assisted development

Commando's refinement was an experiment in AI-assisted development. The maintainer set up the project tooling and built the original foundations, then directed the design, reviewed the changes, and approved what shipped. AI assisted with the design-system audit, visual exploration, implementation, documentation, and verification. The [decision records](docs/decisions/) document the contributions and accepted decisions.

## Getting started

Requires Node.js `24.15.0` and pnpm `11.0.9`.

```sh
nvm use
corepack enable
pnpm install
pnpm dev
```

Vite serves the app at `http://localhost:5173` by default.

To explore the components and their documentation:

```sh
pnpm storybook
```

Storybook runs at `http://localhost:6006`.

## Checks

Install browser dependencies before running tests:

```sh
pnpm exec playwright install
```

| Command                | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| `pnpm lint`            | Lint, formatting, and application type checks |
| `pnpm test --run`      | Unit and Storybook browser tests              |
| `pnpm test:playwright` | App tests in Chromium, Firefox, and WebKit    |
| `pnpm build`           | Production app build                          |
| `pnpm build-storybook` | Static Storybook build                        |

Component behaviour and implementation details are documented in Storybook.
