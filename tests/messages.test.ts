import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const load = (l: string) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const flat = (o: object, p = ""): [string, string][] =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === "string" ? [[p + k, v]] : flat(v, `${p}${k}.`)));
// ICU placeholders and rich-text tags must survive translation.
const tokens = (s: string) => (s.match(/\{\w+\}|<\/?\w+>/g) ?? []).sort().join();

test("English and Khmer have the same keys and placeholders", () => {
  const en = new Map(flat(load("en")));
  const km = new Map(flat(load("km")));
  assert.deepEqual([...km.keys()].sort(), [...en.keys()].sort());
  for (const [key, value] of en) {
    assert.equal(tokens(km.get(key)!), tokens(value), key);
    assert.ok(km.get(key)!.trim(), `${key} is empty`);
  }
});
