# Singapore Easter 2027 Visual Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Singapore sales page into a premium editorial travel campaign without changing its conversion behavior.

**Architecture:** Preserve the existing component tree and campaign helpers. Replace only the `singapore-*` visual language with a new layered CSS system, and make small semantic class additions where required for editorial composition.

**Tech Stack:** Next.js 16, React 19, TypeScript, CSS, Node native tests.

**Spec:** `docs/superpowers/specs/2026-12-15-singapore-easter-2027-visual-refinement-design.md`

## Global Constraints

- Preserve every CTA code, WhatsApp URL, price state, tracking event, and responsive interaction.
- Keep WhatsApp emerald exclusively for WhatsApp conversion controls.
- Keep all PRD copy and offer claims unchanged.
- Use named temporary Singapore images; do not alter asset contracts.

## Review Focus

- Mobile CTA and fixed header remain readable above editorial image treatment.
- Pricing stays legible against the richer visual system.
- Every non-WhatsApp interactive control retains an obvious focus state.
- The experience row works without horizontal clipping at 360px.
- Contrast remains readable over hero imagery.

---

### Task 1: Editorial visual system

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/marketplace/singapore-easter-landing.tsx`
- Test: `tests/singapore-campaign.test.mjs`

**Interfaces:**
- Consumes: existing `singapore-*` CSS class hooks and campaign helper behavior.
- Produces: premium responsive presentation without altering conversion APIs.

- [ ] **Step 1: Write a failing helper test** for the unchanged mobile-bar presentation condition.
- [ ] **Step 2: Run `npm test -- singapore-campaign`** and observe the expected failure.
- [ ] **Step 3: Make the smallest semantic component additions and layer a premium editorial CSS override** for hero, narrative, inclusion ledger, experiences, pricing, information sections, final CTA, and mobile layout.
- [ ] **Step 4: Run `npm test`, `npx tsc --noEmit`, and `npm run lint`** and confirm no errors.
- [ ] **Step 5: Run `npm run build -- --webpack` and inspect the live route** at desktop and narrow viewports.
- [ ] **Step 6: Commit** the visual refinement.
