import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const headerPath = new URL("../src/components/layout/header.tsx", import.meta.url);

test("links the primary navigation to the Singapore Easter campaign", async () => {
  const header = await readFile(headerPath, "utf8");

  assert.ok(header.includes('label: "Singapore"'));
  assert.ok(header.includes('href: "/packages/singapore-easter-2027"'));
});
