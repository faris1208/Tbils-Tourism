import assert from "node:assert/strict";
import test from "node:test";
import {
  priceFor,
  resolveLine,
  shouldShowMobileBar,
  whatsappUrl,
} from "../src/lib/singapore-campaign.mjs";

const beforeDeadline = new Date("2027-01-31T22:58:59.000Z");
const afterDeadline = new Date("2027-01-31T23:00:00.000Z");

test("uses early bird prices until the Lagos deadline", () => {
  assert.equal(priceFor("double", beforeDeadline), 3000000);
  assert.equal(priceFor("single", beforeDeadline), 3400000);
});

test("uses normal prices at the Lagos price rollover", () => {
  assert.equal(priceFor("double", afterDeadline), 3200000);
  assert.equal(priceFor("single", afterDeadline), 3600000);
});

test("keeps a valid stored WhatsApp line and otherwise falls back deterministically", () => {
  assert.equal(resolveLine("line-2", 0.1), "line-2");
  assert.equal(resolveLine("not-a-line", 0.1), "line-1");
  assert.equal(resolveLine(null, 0.9), "line-2");
});

test("routes Singapore booking to the WhatsApp number printed on the campaign card", () => {
  const href = whatsappUrl({
    line: "line-1",
    code: "SG-DBL",
    room: "double",
    now: afterDeadline,
    soldOut: false,
  });

  assert.equal(
    href,
    "https://wa.me/2348132656354?text=Hello%20TBIL%2C%20I%20want%20to%20book%20the%20Singapore%20Easter%20package%20(26-31%20March%202027)%2C%20Double%20Occupancy%20at%20%E2%82%A63%2C200%2C000.%20What%20are%20the%20next%20steps%3F%20Ref%3A%20SG-DBL",
  );
});

test("uses the waiting-list message when the sold-out switch is active", () => {
  const href = whatsappUrl({
    line: "line-1",
    code: "SG-HERO",
    now: beforeDeadline,
    soldOut: true,
  });

  assert.match(href, /Please%20add%20me%20to%20the%20waiting%20list/);
  assert.match(href, /Ref%3A%20SG-HERO/);
});

test("shows the mobile CTA only after the hero and before the final call", () => {
  assert.equal(shouldShowMobileBar(false, false), false);
  assert.equal(shouldShowMobileBar(true, false), true);
  assert.equal(shouldShowMobileBar(true, true), false);
});
