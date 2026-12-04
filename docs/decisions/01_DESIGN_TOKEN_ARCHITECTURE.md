# UDR-0001 — Token architecture

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Architecture
- **Origin:** AI
- **Approved by:** Human

## Context

Commando currently defines brand colours, semantic colour roles and theme-specific values in a shared stylesheet. Other visual properties, including spacing, typography and radii, are predominantly defined within component stylesheets.

The refinement requires a coherent token architecture that demonstrates design system capability without introducing unnecessary abstraction for the existing component inventory.

## Alternatives

### Flat architecture

Components consume tokens directly without a formal distinction between foundational values and semantic roles.

Simple to implement and maintain, but provides limited separation between visual values and design intent.

### Two-tier architecture

Primitive tokens define foundational values, while semantic tokens express their intended purpose.

Provides clear separation of responsibilities and supports theming without requiring component-specific abstractions.

### Mandatory three-tier architecture

Primitive, semantic and component tokens form a consistent hierarchy through which token values are resolved.

Provides greater component-level control but introduces additional indirection and maintenance overhead that may not be justified by Commando's scale.

## Decision

Adopt a two-tier token architecture with optional component-level tokens.

The following conventions apply:

- Primitive tokens define foundational visual values.
- Semantic tokens reference primitives and express design intent.
- Component tokens reference semantic or primitive tokens where independent component-level control is justified.
- Component styles prefer semantic tokens where an appropriate role exists.
- Direct consumption of primitive tokens is permitted.
- Local CSS values remain appropriate for component-specific layout and implementation constraints.
- Lower token tiers must not reference higher tiers.
- Theming is primarily handled through semantic token mappings.

Not every CSS value requires a token, and not every primitive token requires a semantic alias.

## Rationale

The selected architecture formalises and extends Commando's existing separation between brand values and semantic colour roles.

It provides sufficient flexibility to demonstrate foundational, semantic and component-level token usage without requiring unnecessary mappings or abstractions.

The architecture remains proportionate to the existing component inventory and the project's intended purpose as a design system showcase.

## Consequences

- Foundational values and contextual design intent are maintained separately.
- Theme-specific mappings can change without requiring corresponding changes to component styles.
- Component-level tokens are introduced selectively rather than universally.
- Token introduction requires judgement about reuse, shared intent and independent control.
- Token categories, naming conventions, filesystem organisation and visual values remain separate decisions.

## Contributions

### Human

Established the project constraint of refining the existing component inventory and avoiding additional work without demonstrable value.

Reviewed and approved the proposed token hierarchy and dependency rules.

### AI

Identified and explained alternative token architectures, evaluated their trade-offs and recommended a two-tier architecture with optional component-level tokens.

Proposed the dependency rules and selective use of token abstractions.

## References

- `docs/PROJECT.md`
- `src/styles.css`
- `src/docs/design-tokens.mdx`
