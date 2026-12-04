# UDR-0007 — Radius system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

The Organic Machine visual direction requires consideration of shape and curvature, balancing geometric precision with organic character.

## Alternatives

- Geometric — predominantly sharp corners and minimal curvature.
- Soft geometric — restrained curvature combined with sharp structural elements.
- Organic — pronounced curvature and softer forms.

## Decision

Adopt soft geometric as the initial exploratory shape direction and establish a foundational radius scale.

| Reference value | CSS value |
| --------------- | --------: |
| 0px             |         0 |
| 2px             |  0.125rem |
| 4px             |   0.25rem |
| 8px             |    0.5rem |
| 12px            |   0.75rem |
| 16px            |      1rem |
| 24px            |    1.5rem |
| Full            |    9999px |

### Usage principles

- Radius primitives are available but their usage is not mandatory.
- Sharp corners remain a valid treatment across all components.
- Consider concentric curvature when composing nested rounded surfaces.
- Defer semantic radius tokens and component assignments.
- Evaluate the necessity of curvature during visual and component refinement.

## Rationale

Establishing a limited radius scale provides a consistent vocabulary for visual experimentation without prematurely prescribing component treatments.

Organic character does not depend exclusively on curvature and may instead emerge through colour, composition, typography and motion.

## Consequences

- Components may ultimately use little or no curvature.
- Unnecessary radius primitives may be removed following implementation.
- Semantic radius tokens remain deferred.
- Final shape treatments remain open to refinement.

## Contributions

### Human

- Selected the soft geometric direction.
- Approved establishing the radius foundation.
- Identified the possibility that rounded corners may ultimately be unnecessary.

### AI

- Proposed three alternative shape directions.
- Developed the foundational radius scale.
- Produced comparative and interactive curvature studies.
- Introduced concentric curvature as a compositional guideline.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
- UDR-0006 — Spacing system
