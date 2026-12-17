import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import test from "node:test";

const componentPath = new URL("../src/components/marketplace/singapore-easter-landing.tsx", import.meta.url);
const stylesheetPath = new URL("../src/app/singapore-campaign.css", import.meta.url);
const assetPaths = [
  "public/singapore/singapore-easter-2027-travel-package-desktop.webp",
  "public/singapore/singapore-easter-2027-travel-package-tablet-landscape.webp",
  "public/singapore/singapore-easter-2027-travel-package-tablet.webp",
  "public/singapore/singapore-easter-2027-travel-package-mobile.webp",
].map((path) => new URL(`../${path}`, import.meta.url));

test("publishes SEO-named responsive Singapore Easter campaign artwork", async () => {
  await Promise.all(assetPaths.map((path) => access(path, constants.R_OK)));
});

test("renders Qatar-style Singapore offer, details and final booking sections", async () => {
  const component = await readFile(componentPath, "utf8");

  for (const assetPath of [
    "/singapore/singapore-easter-2027-travel-package-mobile.webp",
    "/singapore/singapore-easter-2027-travel-package-tablet-landscape.webp",
    "/singapore/singapore-easter-2027-travel-package-tablet.webp",
    "/singapore/singapore-easter-2027-travel-package-desktop.webp",
  ]) {
    assert.ok(component.includes(assetPath), `missing responsive creative source: ${assetPath}`);
  }

  for (const section of ["singapore-campaign__offer", "singapore-campaign__details", "singapore-campaign__final"]) {
    assert.ok(component.includes(section), `missing Qatar-style section: ${section}`);
  }

  for (const code of ["SG-CAMPAIGN", "SG-DOUBLE", "SG-SINGLE", "SG-FINAL"]) {
    assert.ok(component.includes(`code: "${code}"`), `missing WhatsApp campaign code: ${code}`);
  }

  for (const inclusion of ["Visa", "4-star hotel", "Airport transfer", "Return flight", "Breakfast", "Half-day city tour", "Gardens by the Bay", "Universal Studios tour"]) {
    assert.ok(component.includes(inclusion), `missing package inclusion: ${inclusion}`);
  }

  assert.ok(component.indexOf("singapore-campaign__creative") < component.indexOf("singapore-campaign__offer"));
  assert.ok(!component.includes("singapore-mobile-bar"));
});

test("uses full-bleed Qatar-style panels with centred Singapore content", async () => {
  const [component, stylesheet] = await Promise.all([
    readFile(componentPath, "utf8"),
    readFile(stylesheetPath, "utf8"),
  ]);

  for (const wrapper of ["singapore-campaign__offer-inner", "singapore-campaign__details-inner"]) {
    assert.ok(component.includes(wrapper), `missing centred full-bleed wrapper: ${wrapper}`);
    assert.ok(stylesheet.includes(`.${wrapper}`), `missing layout rules for: ${wrapper}`);
  }

  assert.ok(stylesheet.includes("--singapore-campaign-gutter"));
  assert.ok(stylesheet.includes("margin-inline: calc(var(--singapore-campaign-gutter) * -1)"));
});

test("keeps the desktop Singapore WhatsApp CTA compact and centred", async () => {
  const stylesheet = await readFile(stylesheetPath, "utf8");

  assert.ok(stylesheet.includes("@media (min-width: 768px)"));
  assert.ok(stylesheet.includes("max-width: 36rem"));
  assert.ok(stylesheet.includes("flex-direction: column"));
});

test("marks every visual Singapore booking button with a WhatsApp icon", async () => {
  const [component, stylesheet] = await Promise.all([
    readFile(componentPath, "utf8"),
    readFile(stylesheetPath, "utf8"),
  ]);

  assert.ok(component.includes("function WhatsAppIcon()"));
  assert.equal((component.match(/<WhatsAppIcon \/>/g) ?? []).length, 3);
  assert.ok(component.includes('aria-hidden="true"'));
  assert.ok(stylesheet.includes(".singapore-campaign__whatsapp-icon"));
});

test("redirects Singapore visitors to WhatsApp one minute after the page opens", async () => {
  const [component, stylesheet] = await Promise.all([
    readFile(componentPath, "utf8"),
    readFile(stylesheetPath, "utf8"),
  ]);

  assert.ok(component.startsWith('"use client"'));
  assert.ok(component.includes("const redirectDelay = 60_000"));
  assert.ok(component.includes("const deadline = Date.now() + redirectDelay"));
  assert.ok(component.includes("useState(60)"));
  assert.ok(component.includes("window.location.assign(bookingUrl)"));
  assert.ok(!component.includes("resetInactivityTimer"));
  assert.ok(!component.includes("activityEvents"));
  assert.ok(component.includes("singapore-campaign__redirect-notice"));
  assert.ok(stylesheet.includes(".singapore-campaign__redirect-notice"));
});
