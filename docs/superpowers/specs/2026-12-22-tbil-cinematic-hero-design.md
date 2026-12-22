# TBIL cinematic rotating hero — design

## Goal

Replace the current split homepage hero with a full-viewport, image-led TBIL travel introduction inspired by the selected editorial direction. The hero will promote exploration and move the enquiry form out of the immediate viewport, retaining the existing final conversion form lower on the homepage.

## Visual direction

- Use the approved editorial composition: oversized serif headline at left, a dark navy cinematic image treatment, small gold campaign tag, two clear calls to action, and compact planning proof points.
- Use original TBIL wording: **“The world is yours to explore.”** This keeps the editorial rhythm of the approved direction without copying a competitor's brand tagline.
- The hero will have no enquiry form. `Explore live packages` continues to point to `/holidays`; `Plan a custom trip` points to `#plan-your-trip`.
- Keep the existing page navigation, ticker, package grid, and final enquiry section unchanged.

## Image assets and SEO filenames

The source images reside in the main project folder at `public/herosection-image/`. Preserve those originals and copy the selected files into this feature worktree as:

| Source image | New public filename | Subject |
| --- | --- | --- |
| `WhatsApp Image 2026-12-21 at 16.46.14 (3).jpeg` | `tbil-maldives-luxury-resort-hero.jpg` | Maldives lagoon resort |
| `WhatsApp Image 2026-12-21 at 16.46.21 (3).jpeg` | `tbil-sydney-harbour-sunset-hero.jpg` | Sydney Harbour and Opera House |
| `WhatsApp Image 2026-12-21 at 16.46.21.jpeg` | `tbil-singapore-marina-bay-night-hero.jpg` | Singapore Marina Bay skyline |
| `WhatsApp Image 2026-12-21 at 16.46.24 (2).jpeg` | `tbil-dubai-skyline-sunset-hero.jpg` | Dubai skyline at sunset |
| `WhatsApp Image 2026-12-21 at 16.46.22 (3).jpeg` | `tbil-egypt-pyramids-desert-hero.jpg` | Pyramids of Giza |

All copies will live under `public/herosection-image/`, with stable, lowercase, hyphenated URLs.

## Interaction and accessibility

- Add a small client-only `HeroSlideshow` leaf component; the rest of the homepage remains a Server Component.
- Render all background image layers in the initial markup, mark them decorative, and cross-fade only their opacity. This avoids layout movement and keeps the headline stable.
- Advance at a measured 6-second interval. The current image is immediately visible on first render.
- If `prefers-reduced-motion: reduce` is set, do not start the timer or animate; show only the first image.
- Apply a stable navy-to-transparent overlay to every slide so text and actions have reliable contrast across every photo.
- The CTA and content order must work without JavaScript; JavaScript only enhances the visual background rotation.

## Verification

- Add targeted source/behavior tests for the five local SEO assets, the two hero CTAs, and reduced-motion behavior.
- Run the full test suite, TypeScript check, lint, and production build.
- Review the hero manually at `http://localhost:3000` on desktop and mobile after the implementation.
