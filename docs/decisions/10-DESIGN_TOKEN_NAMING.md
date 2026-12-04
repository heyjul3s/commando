# UDR-0010 — Token naming conventions

- **Date:** 2026-12-04
- **Status:** Accepted
- **Category:** Architecture
- **Origin:** Collaborative
- **Approved by:** Human

## Context

Commando requires consistent and predictable naming conventions across its primitive, semantic and optional component token tiers.

## Alternatives

- Value-based naming across all primitive categories.
- Numerical scale-based naming across all primitive categories.
- Hybrid naming based on the nature of each token category.

## Decision

Adopt a hybrid naming convention using lowercase kebab-case for CSS custom properties.

### Primitive tokens

Use numerical scales for colour, explicit values for measurable quantities and descriptive names for other properties.

| Category    | Example                 |
| ----------- | ----------------------- |
| Colour      | `--color-jade-800`      |
| Font family | `--font-family-manrope` |
| Font size   | `--font-size-16`        |
| Font weight | `--font-weight-600`     |
| Spacing     | `--spacing-24`          |
| Radius      | `--radius-8`            |
| Elevation   | `--shadow-soft`         |
| Duration    | `--duration-300`        |
| Easing      | `--easing-natural`      |

Numerical names for rem-based measurements represent their reference pixel values at the default 16px root font size.

### Semantic tokens

Follow the category-role-modifier convention.

Examples:

- `--color-surface-base`
- `--color-text-primary`
- `--color-border-strong`
- `--color-surface-selected`
- `--font-size-body`
- `--duration-transition`

Semantic names remain consistent across themes.

### Component tokens

Follow the component-property-modifier convention.

Examples:

- `--command-palette-background`
- `--command-palette-radius`
- `--command-item-background-selected`

Introduce component tokens only where independent styling control is justified.

### General rules

- Use lowercase kebab-case.
- Omit mandatory tier prefixes.
- Omit a global Commando namespace.
- Use consistent interaction state suffixes.
- Avoid unnecessary abbreviations.
- Avoid value-dependent semantic names.
- Retain existing token names where they conform to the convention.
- Omit modifiers where unnecessary.

## Rationale

A hybrid convention balances readability, predictability and flexibility.

Numerical colour scales accommodate palette refinement without encoding exact colour values into names. Explicit numerical measurements reduce unnecessary abstraction. Semantic and component names communicate intended usage independently of their underlying values.

## Consequences

- Existing tokens may require renaming during migration.
- Exact colour scale indices remain deferred until implementation.
- Semantic and component tokens are introduced according to demonstrated requirements.
- Naming examples are illustrative rather than a mandatory token inventory.

## Contributions

### Human

- Approved the hybrid naming convention.
- Confirmed alignment with their preferred naming approach.

### AI

- Evaluated value-based and scale-based naming alternatives.
- Proposed the hybrid convention.
- Developed naming structures and illustrative examples.

## References

- UDR-0001 — Token architecture
- UDR-0002 — Token categories
