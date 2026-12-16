# Singapore Easter 2027 Campaign Creative Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a Qatar-style, responsive Singapore campaign-creative route with a single WhatsApp booking action.

**Architecture:** Move the four user-provided responsive campaign creatives into the route’s public asset directory under SEO-friendly names. Replace the existing interactive long-form landing component with a minimal semantic picture-and-CTA component while retaining the campaign WhatsApp link builder.

**Tech Stack:** Next.js 16, React, TypeScript, CSS, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-15-singapore-easter-2027-campaign-creative-design.md`

## Global Constraints

- The route contains the campaign creative and one booking action only.
- Use the existing WhatsApp campaign URL builder with the default booking line; do not add an automatic redirect.
- Public filenames are lower-case, hyphenated, and descriptive of Singapore Easter 2027 travel campaign artwork.
- Source selection covers mobile, portrait tablet, landscape tablet, and desktop.

## Review Focus

- The mobile source must appear before wider sources in the picture element.
- Tablet landscape must select the purpose-built landscape asset before the general tablet source.
- The CTA must remain readable and reachable without obscuring any part of the supplied campaign artwork.
- No obsolete long-form Singapore markup or fixed mobile booking bar may render on this route.
- The poster must scale without cropping at desktop and mobile viewports.

### Task 1: Replace the Singapore route with the responsive campaign creative

**Files:**
- Create: `public/singapore/singapore-easter-2027-travel-package-{desktop,tablet,tablet-landscape,mobile}.webp`
- Modify: `src/components/marketplace/singapore-easter-landing.tsx`
- Modify: `src/app/globals.css`
- Modify: `tests/singapore-page-structure.test.mjs`

**Interfaces:**
- Consumes: `campaign`, `whatsappUrl`, and the supplied campaign creative files.
- Produces: a responsive `picture` with SEO-named source assets and one `SG-CAMPAIGN` WhatsApp CTA.

- [ ] Update the structure test to assert the four SEO asset paths, portrait/landscape responsive sources, a campaign booking CTA, and removal of old long-form navigation.
- [ ] Run `node --test tests/singapore-page-structure.test.mjs`; expect it to fail before the asset migration and component replacement.
- [ ] Copy the supplied art into `public/singapore` under the planned SEO names.
- [ ] Replace the existing landing component with the campaign image and one booking action using the existing WhatsApp URL helper.
- [ ] Add scoped campaign CSS that preserves the whole image at every breakpoint and keeps the CTA clear of the artwork.
- [ ] Run the focused test, `npm test`, `npx tsc --noEmit`, `npm run lint`, and `npm run build -- --webpack`; expect no errors.
- [ ] Inspect the live route at desktop and mobile sizes, then commit the replacement.
