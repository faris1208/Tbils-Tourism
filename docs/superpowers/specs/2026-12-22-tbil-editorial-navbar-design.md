# TBIL editorial grouped navigation — design

## Goal

Replace the crowded homepage navigation with the approved Option A editorial glass bar. Keep the highest-value travel links visible, group secondary destination discovery links under one accessible menu, and retain a clear trip-planning conversion action.

## Desktop navigation

- Preserve the existing transparent-over-hero and solid-on-scroll behavior.
- Keep `Holidays`, `Qatar`, and `Singapore` as direct links.
- Replace the direct `Tours`, `Experiences`, `Destinations`, and `Deals` links with a bordered `Explore` menu trigger.
- The menu exposes those four links in a dark, glass-like anchored panel. It opens with click/keyboard interaction and closes after a destination is selected, Escape is pressed, or focus leaves the control.
- Retain the wishlist and login controls, using a simple outlined heart icon rather than a text character.
- Style `Plan my trip` as a compact, warm-gold pill linking to `/#plan-your-trip`.

## Mobile navigation

- Keep the existing menu button as the small-screen entry point.
- When open, the full navigation appears in a readable dark panel; the Explore links are visible within that panel instead of relying on hover.
- The primary trip-planning action remains visible and usable on small screens.

## Accessibility and behavior

- Use a semantic button with `aria-expanded` and `aria-controls` for the Explore panel.
- Use visible focus states and close the menu with Escape.
- Do not remove Singapore from the global navigation.
- Keep the component as the existing client component; no routing or content-page changes are required.

## Verification

- Add focused navigation tests for primary links, grouped secondary links, the Explore trigger’s accessibility attributes, and the trip-planning URL.
- Run the full tests, TypeScript check, lint, and production build.
