# TBIL Cinematic Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved full-viewport TBIL hero with five SEO-named local destination images, subtle background cross-fades, and no enquiry form in the hero.

**Architecture:** Keep `Home` as a Server Component and introduce a small client-only `HeroSlideshow` component for image state and timing. The slideshow owns the local image list and renders decorative, stacked image layers; the homepage owns the editorial copy, CTAs, and stable semantic structure. CSS Modules provide all composition, opacity transitions, responsive layout, and reduced-motion behavior.

**Tech Stack:** Next.js 16 App Router, React, TypeScript, CSS Modules, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-22-tbil-cinematic-hero-design.md`

## Global Constraints

- Preserve the five source images; create SEO-named lowercase, hyphenated copies in `public/herosection-image/`.
- Use the exact selected asset names from the design spec.
- Use original TBIL copy: “The world is yours to explore.”
- Do not render `TripEnquiryForm` in the hero; retain the existing final enquiry section.
- Keep `/holidays` and `#plan-your-trip` as the hero CTA targets.
- Advance slides at six seconds; when reduced motion is preferred, show the first image and start no timer.
- Background images are decorative; the hero’s heading and actions must remain accessible without JavaScript.

## Review Focus

- A visitor who prefers reduced motion sees a static first image and no changing background; add static source coverage in Task 2.
- Renamed image URLs contain no spaces or WhatsApp source filenames; add asset path coverage in Task 1.
- A slow or disabled JavaScript load still exposes the heading and both action links; add hero structure coverage in Task 3.
- A narrow screen has no hidden overlap from the removed form and keeps both CTAs usable; add responsive CSS coverage in Task 3.
- The image timer clears after unmount and advances only once per six-second cycle; add behavior/source coverage in Task 2.

---

### Task 1: Prepare SEO-named hero image assets

**Files:**
- Create: `public/herosection-image/tbil-maldives-luxury-resort-hero.jpg`
- Create: `public/herosection-image/tbil-sydney-harbour-sunset-hero.jpg`
- Create: `public/herosection-image/tbil-singapore-marina-bay-night-hero.jpg`
- Create: `public/herosection-image/tbil-dubai-skyline-sunset-hero.jpg`
- Create: `public/herosection-image/tbil-egypt-pyramids-desert-hero.jpg`
- Modify: `tests/homepage-structure.test.mjs`

**Interfaces:**
- Consumes: the five source filenames specified in the approved design spec.
- Produces: five stable public image URLs consumed by `HeroSlideshow` in Task 2.

- [ ] **Step 1: Write a failing image-asset test**

Assert that the five SEO filenames exist under `public/herosection-image/`, are non-empty image files, and no homepage source uses a `WhatsApp Image` path.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: FAIL because the SEO-named images do not yet exist.

- [ ] **Step 3: Copy the five selected user-owned images into the public directory with the exact filenames**

Use the source-to-destination mapping from the design spec. Do not alter or delete the original user assets in the main project directory.

- [ ] **Step 4: Run the focused test to verify it passes**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add public/herosection-image tests/homepage-structure.test.mjs
git commit -m "add SEO-ready TBIL hero imagery"
```

### Task 2: Implement the client-only hero slideshow

**Files:**
- Create: `src/components/marketplace/hero-slideshow.tsx`
- Modify: `src/components/marketplace/home.module.css`
- Modify: `tests/homepage-structure.test.mjs`

**Interfaces:**
- Consumes: the five public URLs from Task 1.
- Produces: `HeroSlideshow(): JSX.Element`, a decorative background stack rendered inside the homepage hero.

- [ ] **Step 1: Write failing slideshow behavior/source tests**

Assert the component contains all five SEO URLs, checks `prefers-reduced-motion`, uses a 6000ms timer with cleanup, and exposes decorative layers without competing accessible text.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: FAIL because `HeroSlideshow` does not exist.

- [ ] **Step 3: Implement `HeroSlideshow(): JSX.Element`**

Mark the component with `"use client"`. Use one active slide index, an effect that advances every 6000ms only when reduced motion is not requested, and cleanup on unmount. Render all five image layers with empty `alt` text and an active CSS class for the current layer.

- [ ] **Step 4: Add the image-layer, dark-overlay, opacity-transition, and reduced-motion styles**

Place the image stack behind the existing hero content. The CSS must keep only the active image visible, preserve a stable dark navy gradient for text contrast, and suppress transition behavior for reduced motion.

- [ ] **Step 5: Run the focused test to verify it passes**

Run: `node --test tests/homepage-structure.test.mjs && npx tsc --noEmit`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/marketplace/hero-slideshow.tsx src/components/marketplace/home.module.css tests/homepage-structure.test.mjs
git commit -m "add cinematic TBIL hero slideshow"
```

### Task 3: Compose the editorial hero and retain conversion flow

**Files:**
- Modify: `src/components/marketplace/home.tsx`
- Modify: `src/components/marketplace/home.module.css`
- Modify: `tests/homepage-structure.test.mjs`

**Interfaces:**
- Consumes: `HeroSlideshow(): JSX.Element` from Task 2 and existing `TripEnquiryForm` usage for the closing section.
- Produces: a full-viewport hero with TBIL editorial copy, package and planning CTAs, and no hero form.

- [ ] **Step 1: Write failing homepage composition tests**

Assert the homepage imports and renders `HeroSlideshow`, contains the approved TBIL headline, preserves links to `/holidays` and `#plan-your-trip`, and renders `TripEnquiryForm` only once in the closing section.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: FAIL because the old two-column form hero remains.

- [ ] **Step 3: Replace the hero composition**

Render `HeroSlideshow` behind a left-aligned editorial content block. Remove the hero form and its grid-column dependency. Use the approved headline and a concise travel-planning lead, plus the existing CTA destinations and proof points.

- [ ] **Step 4: Refine responsive hero styles**

Match the approved Option A hierarchy at desktop and mobile: full viewport at larger widths, no content clipping, compact proof points, and stacked action controls on narrow screens.

- [ ] **Step 5: Run focused verification**

Run: `node --test tests/homepage-structure.test.mjs && npx tsc --noEmit && npm run lint`

Expected: PASS with no new lint errors.

- [ ] **Step 6: Commit**

```bash
git add src/components/marketplace/home.tsx src/components/marketplace/home.module.css tests/homepage-structure.test.mjs
git commit -m "redesign TBIL homepage hero"
```

### Task 4: Verify the complete homepage change

**Files:**
- Verify: `src/components/marketplace/home.tsx`
- Verify: `src/components/marketplace/hero-slideshow.tsx`
- Verify: `src/components/marketplace/home.module.css`
- Verify: `public/herosection-image/`

**Interfaces:**
- Consumes: all prior task outputs.
- Produces: a verified local homepage implementation ready for visual review.

- [ ] **Step 1: Run the full automated suite**

Run: `npm test && npx tsc --noEmit && npm run lint && npm run build -- --webpack`

Expected: all tests, types, and build pass; record any unrelated pre-existing warnings.

- [ ] **Step 2: Review the desktop and mobile homepage at localhost**

At `http://localhost:3000`, check that the image cross-fade is calm, text stays legible through every slide, reduced-motion behavior is static, and the lower enquiry form remains available.

- [ ] **Step 3: Commit verification-only adjustments if required**

```bash
git add src/components/marketplace/hero-slideshow.tsx src/components/marketplace/home.tsx src/components/marketplace/home.module.css tests/homepage-structure.test.mjs
git commit -m "polish cinematic TBIL hero"
```
