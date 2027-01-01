# Design system

# Design system

The visual direction, color specification, type roles, spacing scale, and wireframes live in
[design.md](./design.md). This document records the implemented interface primitives.

## Foundations

- Semantic CSS variables provide light and dark themes. Switch themes from the top utility bar;
  the preference is stored in browser local storage.
- Interface type uses the system sans-serif stack. Editorial titles and evidence use Georgia with
  serif fallbacks; no remote font download is required.
- Spacing follows a 4px base, with fine rules instead of elevated card grids.
- Keyboard focus is visible; reduced-motion preferences disable animations.

## Components

The `/components` gallery documents and exercises:

- Buttons, inputs, badges, and skill chips
- Data table, tabs, and score bars
- Radix-based dialog and drawer
- Toast, empty state, skeleton loader, and evidence highlight

The main shell includes role-aware navigation, a Ctrl/Command+K navigation palette, a responsive
navigation drawer, a theme switch, and a route-level error boundary. The overview is synthetic
demonstration content, not a live candidate ranking service.

## Accessibility checks

- Gallery keyboard behavior is tested for tabs and navigation.
- Playwright axe checks cover the gallery in both light and dark themes.
- Maintain accessible names and visible focus when adding new icon-only controls.
