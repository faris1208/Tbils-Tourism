import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const componentPath = new URL("../src/components/marketplace/singapore-easter-landing.tsx", import.meta.url);

test("exposes campaign navigation with matching section anchors", async () => {
  const component = await readFile(componentPath, "utf8");

  for (const [href, id] of [["#story", "story"], ["#included", "included"], ["#stay", "stay"], ["#questions", "questions"]]) {
    assert.match(component, new RegExp(`href=${"{\""}${href}${"\"}"}`));
    assert.match(component, new RegExp(`id=${"{\""}${id}${"\"}"}`));
  }
});
