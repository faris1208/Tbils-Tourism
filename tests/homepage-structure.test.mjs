import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homePath = new URL("../src/components/marketplace/home.tsx", import.meta.url);
const stylesheetPath = new URL("../src/components/marketplace/home.module.css", import.meta.url);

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
