import test from "node:test";
import assert from "node:assert/strict";
import { access } from "../src/lib/lock.ts";

const basic = (s: string) => "Basic " + Buffer.from(s, "utf8").toString("base64");
const env = { NODE_ENV: "production", SITE_PASSWORD: "ganz-geheim-ä-123" };

test("Sperre: zu ohne Passwort, offen nur mit richtigem Login oder SITE_LOCKED=0", () => {
  assert.equal(access({ NODE_ENV: "production" }, null), "off");
  assert.equal(access({ ...env, SITE_PASSWORD: "kurz" }, basic("studio:kurz")), "off");
  assert.equal(access(env, null), "login");
  assert.equal(access(env, "Basic %%%"), "login");
  assert.equal(access(env, basic("studio:falsch")), "login");
  assert.equal(access(env, basic("studio:ganz-geheim-ä-123x")), "login");
  assert.equal(access(env, basic("studio:ganz-geheim-ä-123")), "ok");
  assert.equal(access({ ...env, SITE_USER: "mika" }, basic("studio:ganz-geheim-ä-123")), "login");
  assert.equal(access({ ...env, SITE_LOCKED: "0" }, null), "ok");
  assert.equal(access({ NODE_ENV: "development" }, null), "ok");
});
