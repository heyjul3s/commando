# UDR-0009 — Motion system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando requires a motion foundation that supports functional interaction while contributing to the organic character of its visual identity.

Motion should communicate state, spatial relationships and interaction feedback without introducing unnecessary friction.

## Alternatives

- Mechanical motion characterised by linear and precise movement.
- Natural motion characterised by controlled acceleration and deceleration.
- Organic motion characterised by fluid transformations and expressive movement.

## Decision

Distinguish between two categories of motion:

- Functional motion — natural, controlled and predictable.
- Expressive motion — organic, experimental and visually distinctive.

### Duration primitives

| Duration | Intended usage                  |
| -------: | ------------------------------- |
|      0ms | Instant changes                 |
|    100ms | Exceptional short transitions   |
|    200ms | Exceptional minor transitions   |
|    300ms | Standard functional transitions |
|    400ms | Spatial transitions             |
|    600ms | Expressive transitions          |

Establish 300–400ms as the preferred duration range for functional transitions.

Shorter durations remain available where justified by interaction requirements. Expressive sequences may require independent timings.

Duration and easing must be evaluated together rather than independently.

### Easing direction

Establish the following initial easing categories:

- Linear
- Ease-in
- Ease-out
- Ease-in-out
- Organic

Exact easing curves and semantic assignments remain deferred until component experimentation.

### Motion principles

- Responsiveness — interaction feedback begins immediately.
- Interruptibility — ongoing transitions must not unnecessarily block subsequent interactions.
- Continuity — interrupted and reversed transitions should preserve natural movement where practical.
- Proportionality — motion characteristics should reflect the nature and extent of the transition.
- Purpose — functional motion should communicate meaningful information rather than introduce decorative delays.

### Implementation principles

- Prefer native CSS for functional motion.
- Consider SVG, Canvas or WebGL for expressive motion where justified.
- Avoid introducing animation dependencies without a demonstrated requirement.
- Defer semantic motion tokens until component requirements emerge.

### Accessibility and performance

- Respect prefers-reduced-motion.
- Preserve functionality when motion is disabled.
- Provide static or simplified alternatives to expressive motion.
- Provide pause or stop controls for continuous animation where applicable.
- Avoid unnecessary interaction delays.
- Prefer performant animation properties where appropriate.
- Suspend unnecessary animation when the application is hidden.

## Rationale

Natural functional motion supports predictable interaction, while organic expressive motion provides an opportunity to establish a distinctive visual identity.

A preferred duration range of 300–400ms allows transitions to develop and settle naturally. Shorter durations remain available to accommodate exceptions.

Deferring exact easing curves allows motion characteristics to be evaluated within actual interaction contexts.

## Consequences

- Exact easing curves remain undecided.
- Component-specific duration and easing assignments remain deferred.
- Expressive motion experiments are not committed production features.
- WebGL adoption remains undecided.
- Motion must be evaluated for accessibility, responsiveness and performance during implementation.

## Contributions

### Human

- Expressed interest in experimental motion and potential WebGL applications.
- Identified 300–400ms as the preferred transition duration range.
- Emphasised the relationship between duration and easing.
- Allowed shorter durations as exceptions.

### AI

- Proposed the distinction between functional and expressive motion.
- Developed alternative motion characteristics and duration scales.
- Produced interactive duration, easing and expressive motion studies.
- Recommended accessibility, performance and implementation constraints.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
