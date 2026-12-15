import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import test from "node:test";

const componentPath = new URL("../src/components/marketplace/singapore-easter-landing.tsx", import.meta.url);
const assetPaths = [
  "public/singapore/singapore-easter-2027-travel-package-desktop.webp",
  "public/singapore/singapore-easter-2027-travel-package-tablet-landscape.webp",
  "public/singapore/singapore-easter-2027-travel-package-tablet.webp",
  "public/singapore/singapore-easter-2027-travel-package-mobile.webp",
].map((path) => new URL(`../${path}`, import.meta.url));

test("publishes SEO-named responsive Singapore Easter campaign artwork", async () => {
  await Promise.all(assetPaths.map((path) => access(path, constants.R_OK)));
});

test("renders the responsive campaign creative with one WhatsApp booking action", async () => {
  const component = await readFile(componentPath, "utf8");

  for (const assetPath of [
    "/singapore/singapore-easter-2027-travel-package-mobile.webp",
    "/singapore/singapore-easter-2027-travel-package-tablet-landscape.webp",
    "/singapore/singapore-easter-2027-travel-package-tablet.webp",
    "/singapore/singapore-easter-2027-travel-package-desktop.webp",
  ]) {
    assert.ok(component.includes(assetPath), `missing responsive creative source: ${assetPath}`);
  }

  assert.ok(component.includes('code: "SG-CAMPAIGN"'));
  assert.ok(!component.includes("singapore-header__nav"));
  assert.ok(!component.includes("singapore-mobile-bar"));
});
