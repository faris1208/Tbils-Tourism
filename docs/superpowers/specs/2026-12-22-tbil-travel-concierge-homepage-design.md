# TBIL Travel Concierge Homepage Design

## Goal

Rebuild the TBIL homepage into a conversion-focused travel concierge experience. The information architecture takes inspiration from the reference journey on TravelMall — an aspirational hero, clearly explained services, bookable packages, practical reassurance, and a lead capture form — without reusing its branding, copy, or visual assets.

The new homepage becomes the visual and interaction foundation for later work on the rest of the TBIL website.

## Product decisions

- The homepage's primary action is a short travel enquiry form, not a catalogue search.
- The form collects a traveller's name, WhatsApp number, email, destination, travel type, dates, traveller count, budget, and optional notes.
- There is no lead-storage, email, or CRM integration in this phase. A successful valid submission opens WhatsApp to TBIL's campaign line (`2348132656354`) with the enquiry encoded as a readable message.
- WhatsApp remains available as a secondary fast-contact path throughout the page.
- Existing package data remains the source of truth for featured holidays. The existing `/holidays` catalogue and campaign routes remain intact.

## Visual direction

TBIL will use a dark travel-journal palette: deep navy, warm sand, restrained gold, and a green WhatsApp accent. The layout should feel editorial and assured rather than like a generic booking site:

- A large, image-led hero with a bold serif display headline and compact sans-serif utility labels.
- A lightly animated destination ticker directly below the hero.
- Generous cream sections broken by dark navy moments, strong photography, and fine rules rather than rounded card-heavy UI.
- High-contrast, clearly labelled calls to action and accessible form controls.
- Mobile layouts preserve the form as an intentional panel rather than compressing it into an unreadable multi-column grid.

## Homepage content and component structure

1. **Navigation and hero**
   - Refresh the header navigation hierarchy and preserve access to Holidays, packages, destination pages, and the existing Singapore campaign.
   - Use a TBIL-specific headline, supporting copy, two calls to action, and a desktop-side/mobile-following enquiry form.
   - The primary form CTA reads as a request for a tailored trip, not a simulated checkout.

2. **Destination ticker**
   - A continuously readable strip of destinations TBIL can arrange, such as Dubai, Doha, Singapore, London, Cape Town, Istanbul, and Bali.

3. **Services and trust**
   - A concise introduction explaining TBIL's end-to-end service.
   - Six service tiles: flights, hotel reservations, holiday packages, visa assistance, tours, and travel insurance.
   - A proof strip that reinforces transparent planning, flexible payment guidance, visa support, and human WhatsApp help without inventing unsupported metrics.

4. **Featured packages**
   - Reuse the existing package catalogue to show selected holidays as real, linked package cards.
   - Include a direct route to the full Holidays catalogue.

5. **Destination or campaign spotlight**
   - Retain a curated Qatar or Singapore feature, styled to match the new system and linked to the corresponding campaign/holiday route.

6. **Travel guidance and conversion close**
   - Introduce a small editorial-style travel guidance section using TBIL-authored planning themes, rather than copied articles.
   - Add a second, full enquiry section for visitors who browse the full homepage before acting.
   - Finish with a concise FAQ, newsletter UI, and an updated contact-rich footer.

## Enquiry flow

1. The visitor fills in the required name, WhatsApp number, destination, travel type, dates, and traveller count. Email, budget, and notes remain optional unless validation requirements prove otherwise.
2. The page validates required fields and gives inline, accessible feedback without navigating away.
3. A valid submission formats each field into a readable TBIL trip enquiry.
4. The browser opens `https://wa.me/2348132656354` with the encoded message, allowing the visitor to review and send it in their own WhatsApp client.
5. If WhatsApp cannot open, the UI presents the number clearly and keeps the completed form available for copying/retrying.

## Responsiveness and accessibility

- All form fields have visible labels, keyboard focus states, and associated error messages.
- Motion honours `prefers-reduced-motion`; the destination ticker becomes static or is reduced when requested.
- The navigation, form, package cards, FAQ, and footer must work at mobile, tablet, and desktop widths.
- Decorative imagery is hidden from screen readers; meaningful package imagery receives concise, relevant alternative text.

## Scope boundaries

This implementation rebuilds the homepage and the shared visual primitives it needs. It does not add a CRM, payment flow, new server API, or duplicate/edit content from TravelMall. The new homepage design system will guide later redesigns of Holidays, Tours, Flights, Visa Assistance, and informational pages after the homepage is accepted.

## Verification

- Add focused tests for the enquiry-to-WhatsApp message generation and required-field validation.
- Confirm existing Singapore campaign, package, and header-navigation tests still pass.
- Run TypeScript, lint, and a production build.
- Review the homepage at desktop and mobile breakpoints before handoff.
