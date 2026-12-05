import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "../src/lib/validate.ts";

test("analyse: Pflichtfelder, Formate, unbekannte Felder", () => {
  assert.deepEqual(Object.keys(validate("analyse", {}).errors), ["url", "firma", "email"]);
  const ok = validate("analyse", { url: "www.firma.ch", firma: "A", email: "a@b.ch", boese: "x" });
  assert.deepEqual(ok.errors, {});
  assert.equal(ok.data.boese, undefined);
  assert.ok(validate("analyse", { url: "firma", firma: "A", email: "a@b" }).errors.url);
  assert.ok(validate("analyse", { url: "a.ch", firma: "A", email: "a@b.ch,x@y.ch" }).errors.email);
});
test("projekt: kein String und zu lang", () => {
  assert.ok(validate("projekt", { name: 5 }).errors.name);
  assert.ok(validate("projekt", { beschreibung: "x".repeat(3001) }).errors.beschreibung);
  assert.ok(validate("projekt", null).errors.bedarf);
});
