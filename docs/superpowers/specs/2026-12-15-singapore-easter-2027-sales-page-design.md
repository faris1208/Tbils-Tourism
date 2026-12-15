# Singapore Easter 2027 Sales Page Design

## Goal

Add a mobile-first Singapore Easter package sales page at `/packages/singapore-easter-2027`. Its only conversion action is an intentional WhatsApp click; TBILS staff complete sales in chat.

## Route and shell

- `src/app/packages/singapore-easter-2027/page.tsx` owns metadata and supplies a server-rendered current time to the client page.
- The page suppresses the marketplace `Header` and `Footer`, instead rendering a campaign-only sticky header and footer.
- The title is `Singapore Easter Package 2027 from Nigeria | TBIL`; the PRD description is used as the meta description.

## Content and layout

Use the copy and section order in the PRD: sticky header, hero, countdown, package rationale, inclusions, experiences, pricing, booking steps, visa support, company reassurance, FAQ, final two-line call-to-action, footer, and mobile booking bar.

The visual system is navy and gold with Plus Jakarta Sans. WhatsApp green is reserved exclusively for WhatsApp calls-to-action. The layout starts at 360px, with full-width, 48px-or-taller buttons, and expands to a centred desktop grid. Until licensed images arrive, named Unsplash placeholders depict the Merlion/skyline, Gardens by the Bay, Universal Studios, and the city.

## Campaign settings and pricing

Create one typed settings module containing the route data, phone lines, Lagos deadline (`2027-01-31T23:59:00+01:00`), early and normal prices, savings, copy, sold-out switch, and WhatsApp reference codes.

The server passes a fresh timestamp to the client on each request. Client time updates the countdown display only; the deadline stays absolute. At `2027-02-01T00:00:00+01:00`, all visible prices and price-card messages use normal prices; early-bird countdown, savings, struck-through prices, deadline copy, and the early-bird FAQ answer disappear. The pricing heading changes to `Choose Your Room`, and final-call copy no longer mentions the discount.

## WhatsApp behavior

- A visitor is assigned Line 1 or Line 2 at random, stored in `localStorage`, and uses the same line on all ordinary CTAs. If browser storage is unavailable, Line 1 is the fallback.
- The two final CTAs intentionally expose their stated line rather than the visitor assignment.
- Each URL is a `wa.me` link with an encoded, PRD-specified message and reference code. Price-card messages name the selected room type and current price. A sold-out switch changes all labels and messages to the waiting-list variant.
- There is no automatic redirect to WhatsApp.

## Supporting interactions

- The FAQ is an accessible accordion with the first item initially open.
- A mobile bottom bar appears only after the hero and hides while the final CTA is visible, leaving page controls unobscured.
- The pricing section invokes a browser `CustomEvent` for `pricing_view`, and every CTA invokes `whatsapp_click` with its reference code, line, room type where applicable, and URL parameters. The integration exposes events locally for future Meta Pixel and GA adapters; no analytics account is configured in this repository.

## Testing and constraints

- Add a minimal Node-based unit-test script for pure campaign helpers: Lagos pricing rollover, CTA copy, WhatsApp URL composition, and line selection/storage fallback.
- Verify build, lint, and the helper tests.
- The five PRD launch questions remain content/operations dependencies and are not invented in the page. The occupancy price-unit ambiguity is shown only as the prescribed `From` phrasing until the travel team confirms it.

## Deliberate exclusions

- No payments, enquiry form, account flow, real inventory, or automatic redirect.
- No claims beyond the approved offer copy; visa approval is expressly not guaranteed.
- No tracking-vendor initialization without the relevant account IDs and consent configuration.
