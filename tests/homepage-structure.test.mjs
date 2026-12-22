import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homePath = new URL("../src/components/marketplace/home.tsx", import.meta.url);
const stylesheetPath = new URL("../src/components/marketplace/home.module.css", import.meta.url);
const slideshowPath = new URL("../src/components/marketplace/hero-slideshow.tsx", import.meta.url);
const heroImagePaths = [
  new URL("../public/herosection-image/tbil-maldives-luxury-resort-hero.jpg", import.meta.url),
  new URL("../public/herosection-image/tbil-sydney-harbour-sunset-hero.jpg", import.meta.url),
  new URL("../public/herosection-image/tbil-singapore-marina-bay-night-hero.jpg", import.meta.url),
  new URL("../public/herosection-image/tbil-dubai-skyline-sunset-hero.jpg", import.meta.url),
  new URL("../public/herosection-image/tbil-egypt-pyramids-desert-hero.jpg", import.meta.url),
];

test("publishes SEO-named local hero imagery instead of WhatsApp source filenames", async () => {
  for (const imagePath of heroImagePaths) {
    const image = await readFile(imagePath);
    assert.ok(image.byteLength > 0, `${imagePath.pathname} should contain an image`);
  }

  const home = await readFile(homePath, "utf8");
  assert.ok(!home.includes("WhatsApp Image"));
});

test("rotates local hero imagery without motion for visitors who opt out", async () => {
  const slideshow = await readFile(slideshowPath, "utf8");

  for (const imagePath of heroImagePaths) {
    assert.ok(slideshow.includes(`/herosection-image/${imagePath.pathname.split("/").at(-1)}`));
  }

  for (const behaviour of ["useEffect", "matchMedia", "prefers-reduced-motion", "6000", "clearInterval", 'alt=""', 'aria-hidden="true"']) {
    assert.ok(slideshow.includes(behaviour), `missing slideshow behaviour: ${behaviour}`);
  }
});

test("renders the TBIL travel-concierge homepage journey", async () => {
  const home = await readFile(homePath, "utf8");

  for (const section of [
    "concierge-hero",
    "concierge-ticker",
    "concierge-services",
    "concierge-packages",
    "concierge-guides",
    "concierge-faq",
    "concierge-close",
  ]) {
    assert.ok(home.includes(section), `missing homepage section: ${section}`);
  }

  assert.ok(home.includes("<TripEnquiryForm"));
  assert.ok(home.includes("packages.slice(0, 3)"));
  assert.ok(!home.includes("setInterval("));
  assert.ok(!home.includes('className="search-wrap"'));
});

test("uses the approved editorial hero while keeping trip planning below the fold", async () => {
  const [home, stylesheet] = await Promise.all([
    readFile(homePath, "utf8"),
    readFile(stylesheetPath, "utf8"),
  ]);

  assert.ok(home.includes('import { HeroSlideshow } from "./hero-slideshow"'));
  assert.ok(home.includes("<HeroSlideshow />"));
  assert.ok(home.includes("The world is yours to explore."));
  assert.ok(home.includes('href="/holidays"'));
  assert.ok(home.includes('href="#plan-your-trip"'));
  assert.equal((home.match(/<TripEnquiryForm/g) ?? []).length, 1);
  assert.ok(stylesheet.includes(".heroSlideshow"));
  assert.ok(!home.includes("className={styles.heroForm}"));
  assert.ok(!stylesheet.includes("grid-template-columns: minmax(0, 0.92fr)"));
});

test("keeps the destination ticker readable when reduced motion is requested", async () => {
  const stylesheet = await readFile(stylesheetPath, "utf8");

  assert.ok(stylesheet.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(stylesheet.includes(".tickerTrack"));
  assert.ok(stylesheet.includes("animation: none"));
  assert.ok(stylesheet.includes(".tickerDuplicate"));
  assert.ok(stylesheet.includes("display: none"));
  assert.ok(stylesheet.includes("overflow: visible"));
  assert.ok(stylesheet.includes("photo-1530789253388-582c481c54b0"));
});
