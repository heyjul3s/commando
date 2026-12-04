# UDR-0002 — Token categories

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Following the adoption of the token architecture in UDR-0001, Commando requires a defined set of foundational token categories.

## Alternatives

- Establish comprehensive token scales upfront.
- Establish foundational categories and progressively define their scales as design and implementation requirements become clearer.

## Decision

Establish six foundational token categories:

- Colour
- Typography
- Spacing
- Radius
- Elevation
- Motion

Defer comprehensive token scales until the visual direction and component requirements are better understood.

Additional categories may be introduced where existing or emerging requirements justify their inclusion.

## Rationale

Establishing foundational categories provides sufficient structure without prematurely defining values or creating unused tokens.

## Consequences

- Token scales will be developed progressively.
- Additional categories are not excluded but are not initial deliverables.
- Component-specific layout constraints may remain local CSS values, consistent with UDR-0001.

## Contributions

### Human

Approved the six foundational categories and explicitly directed that comprehensive scales be deferred until requirements become clearer.

### AI

Proposed the foundational categories, recommended including motion and explained the trade-offs between comprehensive and requirements-driven scales.

## References

- UDR-0001 — Token architecture
- `docs/PROJECT.md`
