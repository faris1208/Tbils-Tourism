# Singapore Easter 2027 Campaign Creative Design

## Goal

Replace the long-form Singapore route with the same campaign-first model as the Qatar offer: one responsive, self-contained Singapore creative and an immediate WhatsApp booking action.

## User-approved direction

Use the supplied Singapore Easter campaign artwork as the page content. The artwork already communicates the destination, six-day itinerary, date, early-bird prices, and package inclusions, so the page must not repeat those details in separate editorial sections.

## Experience

- Present the supplied creative at its natural ratio with a `picture` element.
- Serve purpose-built creative files for desktop, portrait tablet, landscape tablet, and mobile.
- Give every public image a descriptive, lower-case, hyphenated SEO filename that includes `singapore`, `easter`, `2027`, `travel`, and its device role.
- Keep one clearly visible, accessible WhatsApp booking action directly under the creative. It uses the existing campaign WhatsApp helper and does not auto-redirect visitors.
- Do not render the former campaign header, countdown, long-form content sections, mobile booking bar, or custom footer on this route.

## Verification

Add a source-level test that protects all responsive asset paths and verifies the former long-form navigation is absent. Run the campaign tests, type check, lint, production build, and live desktop/mobile visual checks.
