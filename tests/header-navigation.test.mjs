import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const headerPath = new URL("../src/components/layout/header.tsx", import.meta.url);
const footerPath = new URL("../src/components/layout/footer.tsx", import.meta.url);
const globalsPath = new URL("../src/app/globals.css", import.meta.url);

test("links the primary navigation to the Singapore Easter campaign", async () => {
  const header = await readFile(headerPath, "utf8");

  assert.ok(header.includes('label: "Singapore"'));
  assert.ok(header.includes('href: "/packages/singapore-easter-2027"'));
});

test("routes global planning and footer contact actions into the concierge flow", async () => {
  const [header, footer, globals] = await Promise.all([
    readFile(headerPath, "utf8"),
    readFile(footerPath, "utf8"),
    readFile(globalsPath, "utf8"),
  ]);

  assert.ok(header.includes('href="/#plan-your-trip"'));
  assert.ok(header.includes('aria-controls="explore-menu"'));
  assert.ok(header.includes("Escape"));
  assert.ok(footer.includes("WhatsApp"));
  assert.ok(footer.includes("https://wa.me/2348132656354"));
  assert.ok(!globals.includes(".site-nav li:nth-child(n+4){display:none}"));
  assert.ok(globals.includes(".site-nav.open{display:flex"));
});
