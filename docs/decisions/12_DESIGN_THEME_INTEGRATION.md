# UDR-0012 — Theme integration

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Architecture
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando already supports light, dark and system theme preferences. The new design foundations must integrate with the existing theme infrastructure without introducing unnecessary architectural changes.

## Alternatives

- Retain the existing theme infrastructure and migrate its visual mappings.
- Refactor theme management alongside the design system implementation.
- Replace theme management with an alternative implementation.

## Decision

Retain the existing theme infrastructure and integrate it with the new token and stylesheet architecture.

### Theme architecture

- Primitive tokens remain theme-independent.
- Semantic tokens define theme-specific mappings.
- Components consume semantic tokens without requiring awareness of the active theme wherever practical.
- Theme-specific mappings reside in `themes.css`.
- Default semantic mappings reside in `semantic.css`.

### Theme management

Preserve the following behaviours:

- System, light and dark preferences.
- System as the default preference.
- Existing preference persistence.
- Response to operating system preference changes when system mode is active.
- Pre-render theme resolution to prevent incorrect theme flashing.
- Graceful fallback when persistent storage is unavailable.

Synchronise the CSS `color-scheme` property with the resolved theme.

Investigate duplicated theme resolution logic, but only consolidate it where doing so preserves initial rendering behaviour and provides a meaningful maintainability improvement.

### BrowserUX.css

- Retain the existing integration.
- Integrate normalisation rules into the appropriate cascade layer.
- Map configurable visual properties to semantic tokens where appropriate.
- Avoid duplicating existing normalisation and base styling rules.

### Storybook

- Consume the same global foundation stylesheets as the application.
- Use the same theme selectors and semantic mappings.
- Maintain independent theme controls without modifying application preferences.
- Ensure theme-specific stories remain isolated from unrelated stories.

## Rationale

The existing theme infrastructure provides the required functionality. Migrating its visual mappings rather than replacing the implementation reduces regression risk and keeps the project focused on design system capability.

Shared foundations ensure that Storybook accurately represents the components used in the application.

## Consequences

- Existing theme mappings require migration.
- BrowserUX.css cascade integration requires verification.
- Storybook theme fixtures require review.
- Theme resolution consolidation remains conditional.
- Existing theme behaviour must be verified following implementation.

## Contributions

### Human

- Confirmed BrowserUX.css is already integrated.
- Approved retaining the existing theme infrastructure and proposed integration approach.

### AI

- Evaluated theme integration approaches.
- Proposed semantic theme mappings.
- Identified theme persistence, initial rendering and Storybook isolation requirements.
- Recommended preserving existing infrastructure and limiting refactoring.

## References

- UDR-0001 — Token architecture
- UDR-0004 — Colour system
- UDR-0008 — Elevation system
- UDR-0010 — Token naming conventions
- UDR-0011 — Stylesheet architecture
