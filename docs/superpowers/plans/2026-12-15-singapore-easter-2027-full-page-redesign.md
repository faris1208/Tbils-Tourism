# Singapore Easter 2027 Full-page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the mixed visual treatment of the Singapore Easter landing page with one cohesive, responsive travel-dispatch campaign experience.

**Architecture:** Keep all campaign behaviour in the existing client landing component and campaign helper module. Add semantic header navigation and section anchors in the component, then apply a final, scoped CSS layer that defines the responsive visual system without affecting other marketplace routes.

**Tech Stack:** Next.js 16, React, TypeScript, CSS, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-15-singapore-easter-2027-full-page-redesign.md`

## Global Constraints

- Preserve the Lagos early-bird rollover, countdown, room-specific WhatsApp messages, tracking, FAQ, and mobile booking bar.
- Keep all new visual rules scoped to `.singapore-page`.
- Use only anchor navigation for the new header links; introduce no routing or dependency changes.
- The mobile header must retain a visible booking action at 360px.

## Review Focus

- Desktop navigation anchors must target sections that exist exactly once.
- Mobile navigation must not create a wrapped or hidden header action.
- Existing WhatsApp CTA classes and codes must remain intact.
- The dark and light sections must retain readable text and keyboard focus contrast.
- Narrow viewport layouts must not create horizontal overflow.

### Task 1: Add semantic campaign navigation

**Files:**
- Modify: `src/components/marketplace/singapore-easter-landing.tsx`
- Create: `tests/singapore-page-structure.test.mjs`

**Interfaces:**
- Consumes: the existing campaign header and landing-page sections.
- Produces: named `#story`, `#included`, `#stay`, and `#questions` page destinations.

- [ ] Write a Node test that reads the landing component and asserts the four required header anchors and matching section IDs exist.
- [ ] Run `node --test tests/singapore-page-structure.test.mjs`; expect it to fail because the header links and IDs are absent.
- [ ] Add the navigation, named anchors, and accessible header label without changing CTA tracking behaviour.
- [ ] Run the focused test and `npm test`; expect all tests to pass.
- [ ] Commit the semantic navigation and test.

### Task 2: Apply the unified responsive visual system

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: `singapore-header__nav`, the four named section IDs, and existing Singapore component classes.
- Produces: a coherent desktop and mobile campaign UI scoped to `.singapore-page`.

- [ ] Add a scoped CSS override for the masthead, hero, narrative, inclusions, experiences, pricing, booking process, trust, FAQ, final CTA, and footer.
- [ ] Confirm with a live preview that the desktop hero makes the value proposition and booking action visible without scrolling.
- [ ] Confirm at a narrow viewport that header links collapse cleanly, imagery remains intentional, and the bottom booking bar does not cover essential content.
- [ ] Run `npm test`, `npx tsc --noEmit`, `npm run lint`, and `npm run build -- --webpack`; expect no errors.
- [ ] Commit the visual redesign.

## Final verification

- [ ] Inspect `git diff --check` and `git status --short`.
- [ ] Review the live `/packages/singapore-easter-2027` route after refresh.
