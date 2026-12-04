# UDR-0004 — Colour system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

The Organic Machine visual direction established in UDR-0003 requires a functional colour system supporting light and dark themes.

## Alternatives

- Establish a comprehensive colour system upfront.
- Establish a limited working palette and refine it through component implementation.

## Decision

Adopt four foundational colour families.

| Family | Initial primitive values                                      |
| ------ | ------------------------------------------------------------- |
| Jade   | #E8EEEA, #B8C9BE, #829D8D, #536B5D, #2B423B, #192C28, #101E1B |
| Ivory  | #FFFCF5, #F5F0E4, #F2E8D5, #E5DAC5, #C9BDA7                   |
| Lime   | #E9FFAD, #CBF65B, #A9D83D, #64851E, #405912                   |
| Coral  | #FFD6CB, #FF8066, #E15D45, #B74330, #823023                   |

White (#FFFFFF) is retained as a functional neutral. Additional values may be introduced where required.

### Initial semantic mappings

| Role             | Light   | Dark    |
| ---------------- | ------- | ------- |
| Base surface     | #E8EEEA | #192C28 |
| Raised surface   | #F5F0E4 | #2B423B |
| Hover surface    | #E5DAC5 | #385249 |
| Selected surface | #CBF65B | #CBF65B |
| Primary text     | #192C28 | #FFFFFF |
| Secondary text   | #536B5D | #B8C9BE |
| Selected text    | #192C28 | #192C28 |
| Primary accent   | #405912 | #CBF65B |
| Secondary accent | #B74330 | #FF8066 |

### Usage principles

- Lime communicates selection, primary actions and meaningful interaction feedback.
- Coral provides secondary expressive accents and is not inherently associated with errors.
- Jade provides structural surfaces, borders and tinted neutrals.
- Ivory provides warmth and light-mode surfaces.
- White provides primary dark-mode typography.
- Additional functional colour families are introduced only where justified.
- Colour must not be the sole means of communicating meaningful states.

## Rationale

A limited working palette preserves the visual identity while allowing accessibility and component requirements to inform subsequent refinements.

## Consequences

- Exact values may be refined during implementation.
- Semantic roles remain consistent across themes.
- Colour combinations must be verified against applicable WCAG AA requirements.
- Comprehensive tonal scales remain deferred.
- Token naming and implementation structure remain undecided.

## Contributions

### Human

- Approved the proposed colour families, initial semantic mappings and usage principles.
- Directed that the palette remain adaptable during implementation.

### AI

- Developed the initial primitive palette and semantic mappings.
- Proposed colour usage principles.
- Produced an interactive colour study.
- Identified accessibility considerations and theme-specific colour requirements.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
