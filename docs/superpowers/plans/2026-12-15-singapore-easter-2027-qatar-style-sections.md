# Singapore Easter 2027 Qatar-style Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Qatar-style offer, package-details, and final booking flow beneath the Singapore campaign artwork.

**Architecture:** Keep the static responsive creative as the route hero and expand the existing server-rendered Singapore component with semantic offer, details, and final CTA sections. Reuse campaign price and WhatsApp helpers, with all styling contained in the existing Singapore campaign stylesheet.

**Tech Stack:** Next.js 16, React, TypeScript, CSS, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-15-singapore-easter-2027-qatar-style-sections-design.md`

## Global Constraints

- Preserve the SEO-named responsive creative sources and the no-auto-redirect policy.
- Use the campaign helper for all room-specific pricing and WhatsApp links.
- Do not restore the former countdown, navigation, FAQ, or long editorial sections.
- Match the Qatar offer hierarchy while retaining Singapore campaign colours and content.

## Review Focus

- Double and single room CTAs must carry their matching room codes and current price.
- The details section lists all eight poster inclusions without inventing an itinerary.
- Offer cards and CTA text retain contrast against navy, orange, and paper backgrounds.
- Mobile sections stack without horizontal overflow or CTA overlap.
- The supplied campaign creative remains the first content on the route.

### Task 1: Add the Qatar-style Singapore offer flow

**Files:**
- Modify: `src/components/marketplace/singapore-easter-landing.tsx`
- Modify: `src/app/singapore-campaign.css`
- Modify: `tests/singapore-page-structure.test.mjs`

**Interfaces:**
- Consumes: `campaign`, `formatNaira`, `isEarlyBird`, `priceFor`, and `whatsappUrl`.
- Produces: offer, details, and final sections with `SG-DOUBLE`, `SG-SINGLE`, and `SG-FINAL` WhatsApp codes.

- [ ] Extend the route test to expect the three section class names, both room codes, the final CTA code, and all eight inclusion labels.
- [ ] Run `node --test tests/singapore-page-structure.test.mjs`; expect it to fail because the poster-only component lacks those sections.
- [ ] Add the semantic offer, details, and final CTA markup with campaign helper-backed prices and URLs.
- [ ] Add the responsive Singapore styling, based on the Qatar offer hierarchy.
- [ ] Run the focused test, `npm test`, `npx tsc --noEmit`, `npm run lint`, and `npm run build -- --webpack`; expect no errors.
- [ ] Inspect desktop and mobile results, then commit the extension.
