# TBIL Editorial Navbar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved Option A glass navigation with an accessible grouped Explore menu and a gold trip-planning CTA.

**Architecture:** Extend the existing client `Header` state with an Explore-menu state and preserve its mobile-menu and auth-modal behavior. Keep link data in one navigation model, render secondary items only inside the accessible Explore panel, and use focused global CSS rules for the visual treatment.

**Tech Stack:** Next.js 16, React, TypeScript, global CSS, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-22-tbil-editorial-navbar-design.md`

## Global Constraints

- Keep Holidays, Qatar, and Singapore as direct navigation links.
- Group Tours, Experiences, Destinations, and Deals under an accessible Explore control.
- Use `aria-expanded` and `aria-controls`; close Explore with Escape and after a secondary link selection.
- Keep the mobile menu readable with all Explore destinations reachable.
- Preserve `/#plan-your-trip` as the trip CTA URL.

## Review Focus

- Keyboard users can open and close Explore and receive an accurate expanded state; test in Task 1.
- Secondary links never disappear from the mobile navigation; test in Task 1 and style in Task 2.
- Scroll state retains readable glass/solid contrast over every hero image; test style contracts in Task 2.
- Existing login, wishlist, and campaign route behavior remain unchanged; cover header routes in Task 1.
- Escape does not close the unrelated auth modal; scope the key handler to Explore in Task 1.

---

### Task 1: Build accessible grouped navigation behavior

**Files:**
- Modify: `src/components/layout/header.tsx`
- Modify: `tests/header-navigation.test.mjs`

**Interfaces:**
- Produces: direct navigation and an Explore button/panel pair for Task 2 styling.

- [ ] **Step 1: Write failing navigation behavior tests**

Assert the header retains direct `Holidays`, `Qatar`, and `Singapore` routes; the secondary routes are supplied by an Explore control with `aria-expanded`, `aria-controls`, and Escape handling; and the CTA remains `/#plan-your-trip`.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/header-navigation.test.mjs`

Expected: FAIL because all routes are flat and no Explore control exists.

- [ ] **Step 3: Implement the grouped Explore button and panel**

Split primary and secondary navigation data, add `exploreOpen` state, use a button with semantic attributes, render the panel links, close on selection or Escape, and keep secondary links available in mobile navigation.

- [ ] **Step 4: Run focused verification**

Run: `node --test tests/header-navigation.test.mjs && npx tsc --noEmit`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/header.tsx tests/header-navigation.test.mjs
git commit -m "group TBIL navigation links"
```

### Task 2: Apply the editorial glass navigation treatment

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tests/header-navigation.test.mjs`

**Interfaces:**
- Consumes: Explore panel classes and attributes from Task 1.
- Produces: desktop and mobile visual behavior for the grouped header.

- [ ] **Step 1: Write failing style contract tests**

Assert that the stylesheet contains the Explore panel, glass backdrop, gold CTA, and mobile menu rules that keep the secondary links visible.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/header-navigation.test.mjs`

Expected: FAIL because the new navigation classes do not have styles.

- [ ] **Step 3: Implement desktop and mobile styles**

Create the translucent glass bar, compact bordered Explore trigger, anchored dark panel, gold Plan My Trip pill, refined outlined heart, and dark mobile drawer styles.

- [ ] **Step 4: Run focused verification**

Run: `node --test tests/header-navigation.test.mjs && npx tsc --noEmit && npm run lint`

Expected: PASS with no new lint errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css tests/header-navigation.test.mjs
git commit -m "style TBIL editorial navbar"
```

### Task 3: Verify the complete navigation change

**Files:**
- Verify: `src/components/layout/header.tsx`
- Verify: `src/app/globals.css`

- [ ] **Step 1: Run complete verification**

Run: `npm test && npx tsc --noEmit && npm run lint && npm run build -- --webpack`

Expected: all checks pass; record any unrelated existing warnings.

- [ ] **Step 2: Inspect the homepage navigation locally**

At `http://localhost:3000`, check desktop grouping, Explore links, mobile menu access, hero contrast, and CTA visibility.
