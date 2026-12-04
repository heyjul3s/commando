# UDR-0006 — Spacing system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando requires a foundational spacing system that supports controlled spatial rhythm, flexible component composition and varying levels of information density.

## Alternatives

- Linear scale based on 4px increments.
- Linear scale based on 8px increments.
- Progressive scale with finer increments at smaller sizes and increasingly larger intervals.

## Decision

Adopt a progressive foundational spacing scale.

| Reference value | Relative value |
| --------------: | -------------: |
|             2px |       0.125rem |
|             4px |        0.25rem |
|             8px |         0.5rem |
|            12px |        0.75rem |
|            16px |           1rem |
|            24px |         1.5rem |
|            32px |           2rem |
|            48px |           3rem |
|            64px |           4rem |
|            96px |           6rem |

### Usage principles

- Use relative units for foundational spacing.
- Allow spacing primitives to be referenced directly.
- Defer semantic spacing tokens until meaningful usage patterns emerge.
- Allow component density to vary according to functional requirements.
- Treat interactive target dimensions independently from spacing primitives.
- Avoid rigid dimensions that prevent content from accommodating text resizing.

## Rationale

A progressive scale provides greater flexibility for fine spatial adjustments than a strict 4px or 8px base grid.

Increasing intervals at larger sizes supports composition-level spacing without introducing unnecessary intermediate tokens.

Deferring semantic spacing avoids premature abstraction and allows semantic roles to emerge from actual component requirements.

## Consequences

- Component-specific spacing assignments remain undecided.
- Semantic spacing will be revisited during component refinement.
- Additional primitives may be introduced where justified.
- Final token naming remains undecided.

## Contributions

### Human

- Selected the progressive spacing scale.
- Identified the limitations of a strict 4px base unit.
- Explicitly deferred semantic spacing decisions.

### AI

- Proposed three alternative spacing scales.
- Produced comparative spacing and density studies.
- Recommended relative units and separation of spacing from interactive target dimensions.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
- UDR-0005 — Typography system</WritingBlock
