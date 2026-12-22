# TBIL Travel Concierge Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the TBIL homepage as an editorial travel-concierge experience whose enquiry forms validate traveller details and open a fully pre-filled WhatsApp conversation.

**Architecture:** Keep server-rendered package data in the existing `Home` entry point while extracting interactive enquiry logic into a small client component and a testable plain-JavaScript URL builder. Isolate the new homepage styling in a CSS Module with `concierge-*` class names so the existing catalogue, Qatar, and Singapore campaign styles are not affected. Update the global header and footer only where they provide homepage-wide navigation and contact context.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS Modules, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-22-tbil-travel-concierge-homepage-design.md`

## Global Constraints

- Use TravelMall only as a structural reference; do not copy its branding, text, layout artwork, or assets.
- Keep `2348132656354` as the homepage enquiry WhatsApp destination.
- Do not add a CRM, lead database, email integration, payment integration, or a new server API.
- Keep existing `/holidays`, `/qatar`, and `/packages/singapore-easter-2027` routes working unchanged.
- Reuse `packages` from `src/lib/packages.ts` for featured holidays.
- Respect `prefers-reduced-motion`, support keyboard use, and retain readable mobile layouts.

## Review Focus

- Empty or whitespace-only required form fields must stay on the page and expose an associated inline error rather than opening WhatsApp.
- User-entered `&`, line breaks, Unicode, and ampersands in notes must remain readable in the WhatsApp message after URL encoding.
- A valid form must use exactly `https://wa.me/2348132656354`, never the secondary Singapore fallback line.
- `prefers-reduced-motion: reduce` must stop the destination ticker animation without hiding its destinations.
- Mobile form fields, package cards, and primary actions must remain a single-column, tap-safe experience rather than overflow horizontally.

---

## File structure

- Create `src/lib/trip-enquiry.mjs`: validates form payloads and builds the TBIL WhatsApp enquiry URL.
- Create `src/components/marketplace/trip-enquiry-form.tsx`: reusable accessible enquiry form used in hero and closing sections.
- Create `src/components/marketplace/trip-enquiry-form.module.css`: form-only layout, validation, and WhatsApp fallback styling.
- Modify `src/components/marketplace/home.tsx`: replace the current rotating/search-led page with the travel-concierge content hierarchy and real package data.
- Create `src/components/marketplace/home.module.css`: responsive homepage-specific visual system and reduced-motion treatment.
- Modify `src/components/layout/header.tsx`: simplify the global navigation and give the plan-trip action a meaningful home anchor.
- Modify `src/components/layout/footer.tsx`: make contact/help links and WhatsApp hand-off useful with the new homepage structure.
- Create `tests/trip-enquiry.test.mjs`: unit coverage for validation and message URL construction.
- Create `tests/homepage-structure.test.mjs`: narrow regression coverage for the required homepage sections and style hooks.

### Task 1: Testable WhatsApp trip-enquiry contract

**Files:**
- Create: `src/lib/trip-enquiry.mjs`
- Create: `tests/trip-enquiry.test.mjs`

**Interfaces:**
- Produces: `HOME_WHATSAPP_NUMBER`, `validateTripEnquiry(input)` returning `{ valid: boolean, errors: Record<string, string> }`.
- Produces: `tripEnquiryWhatsAppUrl(input)` returning a `https://wa.me/2348132656354?text=...` URL after validation.
- Consumed by: `TripEnquiryForm` in Task 2.

- [ ] **Step 1: Write failing tests for complete and invalid enquiries**

```js
assert.deepEqual(validateTripEnquiry({ name: "", phone: "", destination: "", travelType: "", travelDates: "", travellers: "" }), {
  valid: false,
  errors: {
    name: "Enter your name.",
    phone: "Enter your WhatsApp number.",
    destination: "Choose a destination.",
    travelType: "Choose a travel type.",
    travelDates: "Tell us when you want to travel.",
    travellers: "Tell us how many people are travelling.",
  },
});
assert.match(tripEnquiryWhatsAppUrl(validEnquiry), /^https:\/\/wa\.me\/2348132656354\?text=/);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/trip-enquiry.test.mjs`

Expected: FAIL because `src/lib/trip-enquiry.mjs` does not exist.

- [ ] **Step 3: Implement the validation and URL builder**

Implement `validateTripEnquiry(input)` and `tripEnquiryWhatsAppUrl(input)` in `src/lib/trip-enquiry.mjs`. Trim required values, preserve optional values when present, and format the message with labelled lines beginning `Hello TBIL, I’d like help planning a trip.`. Encode the complete message with `URLSearchParams`.

- [ ] **Step 4: Add the special-character regression assertion**

```js
assert.match(
  decodeURIComponent(tripEnquiryWhatsAppUrl({ ...validEnquiry, notes: "Food & culture — no red-eye flights" })),
  /Food & culture — no red-eye flights/,
);
```

- [ ] **Step 5: Run the focused test to verify it passes**

Run: `node --test tests/trip-enquiry.test.mjs`

Expected: PASS with all enquiry contract tests green.

- [ ] **Step 6: Commit the enquiry contract**

```bash
git add src/lib/trip-enquiry.mjs tests/trip-enquiry.test.mjs
git commit -m "add TBIL trip enquiry WhatsApp flow"
```

### Task 2: Reusable accessible enquiry form

**Files:**
- Create: `src/components/marketplace/trip-enquiry-form.tsx`
- Create: `src/components/marketplace/trip-enquiry-form.module.css`
- Modify: `tests/trip-enquiry.test.mjs`

**Interfaces:**
- Consumes: `validateTripEnquiry(input)` and `tripEnquiryWhatsAppUrl(input)` from Task 1.
- Produces: `TripEnquiryForm({ idPrefix, title, compact? })` React component.
- Consumed by: hero and closing conversion sections in Task 3.

- [ ] **Step 1: Add a failing source-level form contract test**

```js
assert.ok(component.includes('aria-describedby'));
assert.ok(component.includes('validateTripEnquiry'));
assert.ok(component.includes('window.location.assign'));
assert.ok(component.includes('HOME_WHATSAPP_NUMBER'));
```

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/trip-enquiry.test.mjs`

Expected: FAIL because the form component does not exist.

- [ ] **Step 3: Implement `TripEnquiryForm`**

Create a client component with controlled state for `name`, `phone`, `email`, `destination`, `travelType`, `travelDates`, `travellers`, `budget`, and `notes`. Render explicit labels and `aria-describedby` error links for required values. On submit, call `validateTripEnquiry`; only call `window.location.assign(tripEnquiryWhatsAppUrl(values))` when valid. Import `HOME_WHATSAPP_NUMBER` for the visible `Chat directly on WhatsApp` fallback link.

- [ ] **Step 4: Add the empty-required-fields test and verify it passes**

Assert that the component keeps the named required error contract and that the URL builder is only invoked after `valid` is true. Run: `node --test tests/trip-enquiry.test.mjs`

Expected: PASS.

- [ ] **Step 5: Commit the reusable form**

```bash
git add src/components/marketplace/trip-enquiry-form.tsx src/components/marketplace/trip-enquiry-form.module.css tests/trip-enquiry.test.mjs
git commit -m "add accessible TBIL trip enquiry form"
```

### Task 3: Travel-concierge homepage composition

**Files:**
- Modify: `src/components/marketplace/home.tsx`
- Create: `src/components/marketplace/home.module.css`
- Create: `tests/homepage-structure.test.mjs`

**Interfaces:**
- Consumes: `packages` from `src/lib/packages.ts`, `PackageCard`, and `TripEnquiryForm` from Task 2.
- Produces: `Home()` with no rotating hero timer or catalogue-search panel.
- Consumed by: `src/app/page.tsx`.

- [ ] **Step 1: Write a failing homepage structure test**

```js
for (const section of [
  'concierge-hero',
  'concierge-ticker',
  'concierge-services',
  'concierge-packages',
  'concierge-guides',
  'concierge-faq',
  'concierge-close',
]) assert.ok(home.includes(section));
assert.ok(home.includes('<TripEnquiryForm'));
assert.ok(home.includes('packages.slice(0, 3)'));
```

- [ ] **Step 2: Run the structure test to verify it fails**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: FAIL because the existing homepage still has the rotating hero and search panel.

- [ ] **Step 3: Compose the new homepage from actual TBIL content**

Replace the current hero/search/category sequence with:

1. image-led `concierge-hero` containing TBIL-specific copy, two actions, and the hero form;
2. an accessible destination ticker listing Dubai, Doha, Singapore, London, Cape Town, Istanbul, and Bali;
3. end-to-end service tiles and a non-fabricated trust strip;
4. three `PackageCard` instances from `packages.slice(0, 3)` plus the Holidays link;
5. one Qatar/Singapore spotlight linked to the current campaign route;
6. TBIL-authored guide cards, native `<details>` FAQ items, newsletter-to-WhatsApp CTA, and a second `TripEnquiryForm` close.

Use semantic headings so there is one `h1`, each major section has an accessible heading, and package data is not duplicated.

- [ ] **Step 4: Create the scoped responsive stylesheet**

Add `home.module.css` and use its exported class names in `Home`. Implement the navy/sand/gold/green editorial system, responsive form placement, legible card grids, visible focus styles, and:

```css
@media (prefers-reduced-motion: reduce) {
  .tickerTrack { animation: none; transform: none; }
}
```

- [ ] **Step 5: Extend the test for reduced motion and verify green**

Run: `node --test tests/homepage-structure.test.mjs`

Expected: PASS, including checks for the `prefers-reduced-motion` rule and preserved ticker content.

- [ ] **Step 6: Commit the homepage redesign**

```bash
git add src/components/marketplace/home.tsx src/components/marketplace/home.module.css tests/homepage-structure.test.mjs
git commit -m "redesign TBIL homepage as travel concierge"
```

### Task 4: Shared navigation and footer alignment

**Files:**
- Modify: `src/components/layout/header.tsx`
- Modify: `src/components/layout/footer.tsx`
- Modify: `tests/header-navigation.test.mjs`

**Interfaces:**
- Consumes: stable route names already registered by the App Router.
- Produces: an unchanged Singapore campaign link and links into homepage planning/contact sections.
- Consumed by: all standard site routes.

- [ ] **Step 1: Add a failing navigation regression test**

```js
assert.ok(header.includes('href="/#plan-your-trip"'));
assert.ok(header.includes('href: "/packages/singapore-easter-2027"'));
assert.ok(footer.includes('WhatsApp'));
```

- [ ] **Step 2: Run the navigation test to verify it fails**

Run: `node --test tests/header-navigation.test.mjs`

Expected: FAIL because the plan-trip anchor and explicit footer WhatsApp path do not yet exist.

- [ ] **Step 3: Update the shared chrome without removing campaign access**

Update navigation labels so `Plan my trip` links to `/#plan-your-trip`, retain the explicit Singapore campaign route, and update footer contact copy/linking to route visitors into the WhatsApp enquiry flow. Do not add dead pages or make off-homepage header actions point to hash fragments that cannot exist.

- [ ] **Step 4: Run the navigation test to verify it passes**

Run: `node --test tests/header-navigation.test.mjs`

Expected: PASS.

- [ ] **Step 5: Commit shared chrome changes**

```bash
git add src/components/layout/header.tsx src/components/layout/footer.tsx tests/header-navigation.test.mjs
git commit -m "align site navigation with travel concierge homepage"
```

### Task 5: Whole-project verification and responsive review

**Files:**
- Modify only if verification identifies a defect in Tasks 1–4.

**Interfaces:**
- Consumes: all prior implementation tasks.
- Produces: a buildable, responsive homepage with its original Singapore campaign behaviour preserved.

- [ ] **Step 1: Run the complete automated suite**

Run: `npm test && npx tsc --noEmit && npm run lint && npm run build -- --webpack`

Expected: tests pass; TypeScript and build exit 0; lint has no new errors (document any pre-existing warnings separately).

- [ ] **Step 2: Review the built homepage at desktop and mobile widths**

Check: hero headline/form balance, ticker legibility, package grid, the final form, focus states, and no horizontal overflow. Test form validation and confirm a complete controlled sample opens a WhatsApp URL whose decoded message includes every supplied field.

- [ ] **Step 3: Commit any verification-only fixes**

```bash
git add src/lib/trip-enquiry.mjs src/components/marketplace/trip-enquiry-form.tsx src/components/marketplace/trip-enquiry-form.module.css src/components/marketplace/home.tsx src/components/marketplace/home.module.css src/components/layout/header.tsx src/components/layout/footer.tsx tests/trip-enquiry.test.mjs tests/homepage-structure.test.mjs tests/header-navigation.test.mjs
git commit -m "polish TBIL travel concierge homepage"
```

## Plan self-review

- **Spec coverage:** Tasks 1–2 implement the exact WhatsApp enquiry flow; Task 3 covers the full homepage hierarchy, real package cards, motion, FAQ, newsletter CTA, and mobile system; Task 4 covers shared chrome; Task 5 checks all routes and responsive behaviour. No requirement is unassigned.
- **Step scan:** Every task starts with a failing test, names exact files/interfaces, specifies a green command, and ends with a focused commit.
- **Type consistency:** `TripEnquiryForm` calls Task 1's `validateTripEnquiry` and `tripEnquiryWhatsAppUrl`; `Home` is the only consumer of the form in the initial implementation.
- **Review focus:** All five risk cases are assigned: Tasks 1–2 cover invalid, special-character, and exact-number cases; Task 3 covers motion and mobile layout.
- **Proportion:** The plan specifies boundaries and testable behaviour without prescribing JSX/CSS implementation details.
