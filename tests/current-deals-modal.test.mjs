import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const currentDealsPath = new URL("../src/components/marketplace/current-deals.tsx", import.meta.url);

test("opens a package-aware planning modal from every deal card", async () => {
  const source = await readFile(currentDealsPath, "utf8");

  for (const expectedBehavior of [
    '"use client"',
    'import { PackageBookingModal } from "./package-booking-modal"',
    "setSelectedDeal(deal)",
    "selectedDeal && <PackageBookingModal",
  ]) {
    assert.ok(source.includes(expectedBehavior), `missing modal behaviour: ${expectedBehavior}`);
  }

  assert.ok(!source.includes('href="/#plan-your-trip"'), "deal planning should no longer scroll to the enquiry section");
});
