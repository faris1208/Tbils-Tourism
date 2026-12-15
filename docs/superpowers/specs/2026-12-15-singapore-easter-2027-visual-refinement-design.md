# Singapore Easter 2027 Visual Refinement Design

## Goal

Elevate the Singapore Easter sales page from a functional campaign layout into a cinematic, premium travel experience that creates desire before presenting the offer.

## Visual direction

Use a refined editorial approach: deep midnight navy, warm ivory, subtle antique-gold accents, and WhatsApp emerald reserved exclusively for conversion actions. Typography becomes more expressive through high-contrast serif display headings paired with a crisp sans-serif interface voice. Spacing, image crops, and thin rules replace dense card treatments.

## Layout decisions

- Hero: immersive, viewport-led night-city composition with a low, calm content block, restrained eyebrow, oversized destination title, and a single strong conversion action.
- Countdown: a slim, elegant editorial band rather than a separate utility card.
- Narrative: use an asymmetric editorial split for the planning rationale and trust sections, avoiding repeated centred section headers.
- Inclusions: retain all eight inclusions, but present them as a quiet typographic ledger on ivory rather than a grid of raised white cards.
- Experiences: feature one large visual story and two offset supporting moments; on small screens retain horizontal scrolling rather than stacked tiles.
- Pricing: retain early-bird urgency but treat the double room as a confident hero offer with restrained supporting detail. The two cards remain directly comparable.
- Process, visa, and FAQ: simplify visual noise, increase line-height and whitespace, preserve accessible accordions and clear CTA contrast.
- Final CTA: make the final dual-line decision feel like a concierged hand-off, with the two contacts clear but calm.

## Interaction and accessibility

No conversion logic changes: countdown, Lagos price rollover, selected WhatsApp line, final two-line exception, tracking events, FAQ behavior, and mobile CTA visibility are preserved. Maintain keyboard focus, semantic headings, mobile 360px behavior, and reduced-motion support.

## Assets

Keep named temporary Singapore placeholders behind interchangeable CSS/markup until licensed imagery arrives. The design must still work with the approved photos without layout changes.

## Verification

Run campaign unit tests, TypeScript validation, lint, and webpack production build. Inspect the live route at desktop and narrow viewport sizes.
