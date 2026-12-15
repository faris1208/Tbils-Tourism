# Singapore Easter 2027 Sales Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the PRD-defined Singapore Easter 2027 mobile sales page with reliable WhatsApp conversion, price rollover, and campaign-only UI.

**Architecture:** A typed campaign-settings module centralizes all offer values and pure helpers. A server route supplies metadata and request-time data; a client landing component renders the campaign and owns countdown, stored line assignment, FAQ, mobile-bar visibility, and locally emitted tracking events. Campaign-only CSS stays namespaced in the global stylesheet.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS, Node native test runner.

**Spec:** `docs/superpowers/specs/2026-12-15-singapore-easter-2027-sales-page-design.md`

## Global Constraints

- Use the PRD copy and claims exactly; do not promise visa approval.
- Route: `/packages/singapore-easter-2027`; no shared navigation or footer.
- Use temporary named Unsplash Singapore placeholders until licensed assets are supplied.
- Use Lagos deadline `2027-01-31T23:59:00+01:00`; rollover happens without deployment.
- WhatsApp green is reserved for campaign WhatsApp CTAs; normal CTAs use the assigned line, final CTAs show both lines.
- No payment, account, enquiry form, tracking SDK initialization, or automatic WhatsApp redirect.

## Review Focus

- A date immediately before and after midnight in Africa/Lagos uses the correct price, copy, and no stale early-bird elements.
- Visitors with unavailable local storage always get a usable Line 1 WhatsApp link.
- Stored invalid line values do not produce an invalid WhatsApp destination.
- The fixed mobile bar does not appear above the final two-line CTA.
- A price-card message continues to use the current price after the deadline.

---

### Task 1: Campaign settings and tested conversion helpers

**Files:**
- Create: `src/lib/singapore-campaign.mjs`
- Create: `tests/singapore-campaign.test.mjs`
- Modify: `package.json`

**Interfaces:**
- Produces: `isEarlyBird(now)`, `priceFor(room, now)`, `whatsappUrl({ line, code, room, now, soldOut })`, `resolveLine(storedLine, randomValue)`, and campaign constants.
- Consumed by: the sales-page client component in Task 2.

- [ ] **Step 1: Write failing Node tests** for pre/post-deadline prices, room-specific current-price WhatsApp messages, line fallback, and waiting-list messages.
- [ ] **Step 2: Run `npm test -- singapore-campaign`** and confirm failure because the helper module does not exist.
- [ ] **Step 3: Add the campaign settings/helper module and native test script** with the PRD phone numbers, code map, prices, deadline, and pure helper implementations.
- [ ] **Step 4: Run `npm test -- singapore-campaign`** and confirm all tests pass.
- [ ] **Step 5: Commit** campaign settings and tests.

### Task 2: Route and campaign landing component

**Files:**
- Create: `src/app/packages/singapore-easter-2027/page.tsx`
- Create: `src/components/marketplace/singapore-easter-landing.tsx`
- Modify: `src/components/layout/header.tsx`
- Modify: `src/components/layout/footer.tsx`

**Interfaces:**
- Consumes: Task 1’s campaign constants and helper functions.
- Produces: an SEO-ready route with all sales-page sections, semantic CTA elements, FAQ, countdown, assigned-line links, tracking custom events, and bottom-bar behavior.

- [ ] **Step 1: Add a failing route smoke assertion** that expects the new route source and campaign heading to exist.
- [ ] **Step 2: Run the smoke assertion** and confirm it fails before the route is added.
- [ ] **Step 3: Implement the server route and client landing component** with every PRD section and interactive behavior; hide the shared header/footer for the campaign route.
- [ ] **Step 4: Run the smoke assertion and `npm run lint`** and confirm they pass without errors.
- [ ] **Step 5: Commit** the route and component.

### Task 3: Responsive campaign styling

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: stable `singapore-*` class names from Task 2.
- Produces: a 360px-first campaign layout with a full-width hero, cards, accessible FAQ, sticky header, and responsive mobile bar.

- [ ] **Step 1: Add a failing source-level style assertion** for the namespaced mobile-bar and WhatsApp CTA rules.
- [ ] **Step 2: Run the assertion** and confirm it fails before the styles exist.
- [ ] **Step 3: Add namespaced campaign CSS** including responsive grids, visible focus states, reduced-motion behavior, safe bottom spacing, and print-free hide/show rules for the bottom bar.
- [ ] **Step 4: Run the assertion, `npm test`, `npm run lint`, and `npm run build`** and confirm successful completion.
- [ ] **Step 5: Commit** styling and verification changes.

## Final Verification

- [ ] Verify direct route rendering, CTA link messages, saved assignment, post-deadline content, accordion, and mobile-bar intersection in a browser.
- [ ] Run `npm test`, `npm run lint`, and `npm run build`.
- [ ] Review the diff against the spec and record any deferred dependencies: licensed imagery, tracking IDs/consent, and five travel-team launch answers.
