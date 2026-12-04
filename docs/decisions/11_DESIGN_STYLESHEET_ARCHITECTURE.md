# UDR-0011 — Stylesheet architecture

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Architecture
- **Origin:** Collaborative
- **Approved by:** Human

## Context

The existing stylesheet architecture requires refinement to accommodate the established token hierarchy while preserving CSS Modules and the existing feature-based application structure.

## Alternatives

- Conventional stylesheet organisation relying on import order and selector specificity.
- Explicit cascade architecture using native CSS cascade layers.

## Decision

Adopt native CSS cascade layers and separate global foundation stylesheets according to their responsibilities.

### File organisation

| File                        | Responsibility                                              |
| --------------------------- | ----------------------------------------------------------- |
| `src/styles.css`            | Global stylesheet entry point and cascade layer declaration |
| `src/styles/primitives.css` | Primitive foundation tokens                                 |
| `src/styles/semantic.css`   | Default semantic token mappings                             |
| `src/styles/themes.css`     | Theme-specific semantic overrides                           |
| `src/styles/base.css`       | Global element styling and defaults                         |
| Colocated `*.module.css`    | Component styling and locally scoped component tokens       |

Organise foundation categories into sections within the primitive stylesheet rather than separate files.

### Cascade layers

Establish the following layer order:

```css
@layer reset, tokens, base, components;
```

- Reset — browser normalisation.
- Tokens — primitive tokens, semantic mappings and theme overrides.
- Base — global element styling and defaults.
- Components — component-specific styling.

### Implementation principles

- Retain native CSS custom properties.
- Retain colocated CSS Modules.
- Scope component tokens locally wherever practical.
- Share foundation stylesheets between Storybook and the demo application.
- Preserve the existing React and feature architecture.
- Do not introduce additional styling frameworks, preprocessors or token-generation tooling.

## Rationale

Explicit cascade layers provide predictable precedence without relying unnecessarily on selector specificity.

Separating foundation responsibilities improves maintainability while retaining a proportionate file structure for the project's size.

## Consequences

- Existing global styles require migration into their respective responsibilities.
- Existing CSS Modules require review for layer integration.
- Unlayered declarations must be reviewed to prevent unintended precedence.
- BrowserUX.css integration must be verified.
- Storybook and application styling must remain consistent.

## Contributions

### Human

- Approved the proposed stylesheet organisation.
- Confirmed alignment with their preferred cascade architecture.

### AI

- Proposed the stylesheet structure.
- Evaluated conventional cascade and cascade layer alternatives.
- Recommended explicit layer precedence.
- Identified migration and integration considerations.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0010 — Token naming conventions
