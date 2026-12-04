# UDR-0005 — Typography system

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Design
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando requires a typography system that balances readability, visual hierarchy and information density while supporting the Organic Machine visual direction.

## Alternatives

- A compact scale with 14px as the default UI size.
- A simplified scale with 16px as the minimum size for all text.
- A flexible scale with 16px as the default and smaller sizes reserved for supporting and supplementary information.

## Decision

Adopt Manrope as the primary typeface, with six foundational font sizes and four font weights.

### Font size primitives

| Size        | Reference | Relative value |
| ----------- | --------: | -------------: |
| Extra small |      12px |        0.75rem |
| Small       |      14px |       0.875rem |
| Base        |      16px |           1rem |
| Medium      |      22px |       1.375rem |
| Large       |      26px |       1.625rem |
| Extra large |      34px |       2.125rem |

### Font weight primitives

| Weight   | Value |
| -------- | ----: |
| Regular  |   400 |
| Medium   |   500 |
| Semibold |   600 |
| Bold     |   700 |

### Initial semantic typography

| Role          | Reference size | Weight | Line height |
| ------------- | -------------: | -----: | ----------: |
| Display       |           34px |    700 |        1.25 |
| Heading       |           26px |    600 |         1.3 |
| Title         |           22px |    600 |         1.3 |
| Body          |           16px |    400 |         1.5 |
| Interactive   |           16px |    500 |         1.5 |
| Supporting    |           14px |    400 |         1.5 |
| Supplementary |           12px |    500 |         1.5 |

### Usage principles

- Use 16px as the default for body content, inputs and interactive labels.
- Use 14px for supporting descriptions, secondary information and section labels.
- Reserve 12px for supplementary information such as keyboard shortcut hints, counters and compact metadata.
- Do not reduce font sizes merely to accommodate overcrowded layouts.
- Establish hierarchy through size, weight, colour, spacing and composition.
- Use relative font sizes and unitless line heights.
- Respect browser font size preferences.
- Self-host Manrope as a variable WOFF2 font.

### Accessibility

WCAG 2.2 AA does not prescribe a minimum font size. The selected sizes are design conventions rather than compliance thresholds.

Typography and component implementations must satisfy applicable requirements for contrast, text resizing, reflow and text spacing.

## Rationale

The six-size scale provides sufficient visual hierarchy and flexibility for information-dense interfaces without requiring an extensive typography system.

Retaining 16px as the default prioritises readability, while restricted use of 14px and 12px accommodates secondary and supplementary information.

## Consequences

- Typography must be evaluated using actual Manrope rendering.
- Components must accommodate user-adjusted text sizes and spacing.
- Semantic typography assignments may be refined during implementation.
- Final token naming remains undecided.

## Contributions

### Human

- Selected Manrope as the primary typeface.
- Challenged the initial 14px default on readability and accessibility grounds.
- Requested an increase of 2px across the three larger font sizes.
- Reconsidered smaller typography after examining WCAG 2.2 AA requirements.
- Approved the final six-size scale.

### AI

- Proposed the initial typography scale and semantic roles.
- Explained accessibility requirements and their distinction from readability recommendations.
- Produced comparative typography and interface previews.
- Recommended font weights, line heights and implementation principles.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
- UDR-0003 — Visual direction
- UDR-0004 — Colour system
- WCAG 2.2 — https://www.w3.org/TR/WCAG22/
