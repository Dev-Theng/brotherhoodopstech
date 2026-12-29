import assert from "node:assert/strict";
import test from "node:test";
import { looksLikeBot, rateLimited } from "../src/lib/spam.ts";
import { contactSchema, demoSchema, todayInCambodia } from "../src/lib/validation.ts";

const contact = {
  fullName: "Sok Dara", companyName: "", phone: "+855 12 345 678", email: "dara@example.com",
  telegram: "", solution: "pos-retail", budget: "undecided", message: "We need a POS for two shops.",
};

test("accepts a complete enquiry", () => assert.ok(contactSchema.safeParse(contact).success));

test("rejects bad phone, email, telegram and short message", () => {
  const r = contactSchema.safeParse({ ...contact, phone: "abc", email: "x@", telegram: "@a", message: "hi" });
  assert.ok(!r.success);
  assert.deepEqual(r.error.issues.map((i) => i.path[0]).sort(), ["email", "message", "phone", "telegram"]);
});

test("demo date cannot be in the past", () => {
  const base = { ...contact, date: "2000-01-01", time: "08:00-10:00", requirements: "" };
  assert.ok(!demoSchema.safeParse(base).success);
  assert.ok(demoSchema.safeParse({ ...base, date: todayInCambodia() }).success);
});

test("Cambodia date rolls over at 17:00 UTC", () => {
  assert.equal(todayInCambodia(Date.UTC(2026, 0, 1, 16, 59)), "2026-01-01");
  assert.equal(todayInCambodia(Date.UTC(2026, 0, 1, 17, 0)), "2026-01-02");
});

test("honeypot and instant submissions are bots", () => {
  assert.ok(looksLikeBot({ website: "x", elapsed: 9000 }));
  assert.ok(looksLikeBot({ website: "", elapsed: 100 }));
  assert.ok(looksLikeBot({}));
  assert.ok(!looksLikeBot({ website: "", elapsed: 9000 }));
});

test("sixth request in the window is limited, then recovers", () => {
  for (let i = 0; i < 5; i++) assert.ok(!rateLimited("ip", 1000));
  assert.ok(rateLimited("ip", 1000));
  assert.ok(!rateLimited("ip", 1000 + 11 * 60_000));
});
