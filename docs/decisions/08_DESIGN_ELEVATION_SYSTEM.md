# UDR-0008 — Elevation system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando requires a visual elevation system that communicates spatial hierarchy while maintaining the restrained, functional aesthetic established by the Organic Machine visual direction.

## Alternatives

- Pure tonal layering without borders or shadows.
- Tonal layering reinforced by functional borders.
- Tonal layering supported by atmospheric shadows.

## Decision

Adopt tonal layering as the primary elevation treatment, reinforced by functional borders where necessary.

Shadows remain available for floating elements where additional spatial separation is beneficial.

### Surface hierarchy

| Level | Role     | Light   | Dark    |
| ----- | -------- | ------- | ------- |
| 0     | Base     | #E8EEEA | #192C28 |
| 1     | Raised   | #F5F0E4 | #2B423B |
| 2     | Floating | #FFFCF5 | #385249 |

Higher elevation levels use lighter surface colours in both themes.

Interaction states remain independent of elevation.

### Semantic border roles

| Role   | Light   | Dark    |
| ------ | ------- | ------- |
| Subtle | #C9BDA7 | #536B5D |
| Strong | #536B5D | #B8C9BE |

Subtle borders provide decorative separation. Strong borders communicate boundaries where sufficient contrast is functionally necessary.

### Shadows

- Shadows are optional rather than a default treatment.
- Prioritise their use for genuinely floating elements.
- Defer exact shadow primitives until component refinement.

### Accessibility

Contrast evaluation identified the following considerations:

- Surface-to-surface contrast does not reach 3:1 across the proposed elevation levels.
- Primary and secondary text satisfy the 4.5:1 normal-text threshold across all three elevation levels.
- Strong border colours exceed 3:1 against all proposed elevation surfaces.
- Bright coral (#FF8066) does not satisfy the normal-text contrast threshold against raised and floating dark-mode surfaces.
- Lime selection (#CBF65B) requires an additional contrasting state indicator in light mode where selection would otherwise depend solely on the background colour.

Restrict bright coral usage where necessary or introduce an accessible variant.

Retain lime selection across both themes, with additional state indicators as required.

### Usage principles

- Communicate depth primarily through tonal differences.
- Introduce borders where functional boundaries require greater contrast.
- Do not rely exclusively on shadows to communicate spatial relationships.
- Keep visual elevation independent of CSS stacking order.
- Reuse the existing colour foundation rather than introducing a separate elevation palette.
- Verify accessibility against actual rendered components, including forced-colours mode.

## Rationale

Tonal layering supports the intended visual direction without introducing unnecessary decorative effects.

Functional borders address insufficient surface contrast where meaningful boundaries must remain distinguishable. Optional shadows provide additional flexibility for overlapping and floating elements.

## Consequences

- Exact shadow values remain deferred.
- Semantic colour mappings are extended to accommodate floating surfaces and border roles.
- Dark-mode hover and floating surfaces currently share #385249 and may require differentiation during implementation.
- Final selection indicators remain undecided.
- Component-level accessibility verification remains necessary.

## Contributions

### Human

- Selected tonal layering during visual direction exploration.
- Requested contrast verification before accepting the elevation system.
- Approved the proposed elevation treatments and accessibility adjustments.

### AI

- Proposed alternative elevation treatments.
- Developed the three-level surface hierarchy.
- Evaluated colour contrast across the proposed surfaces.
- Identified potential accessibility issues involving borders, coral text and lime selection.
- Recommended semantic border roles and additional selection indicators.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
- UDR-0004 — Colour system
- WCAG 2.2 — https://www.w3.org/TR/WCAG22/
