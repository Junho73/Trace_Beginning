import assert from "node:assert/strict";
import { test } from "node:test";
import { DAILY_LIMIT, allowCreate, readJson } from "./guard.ts";

const post = (body: string, length = String(body.length)) =>
  new Request("http://x/", { method: "POST", body, headers: { "content-length": length } });

test("only small, valid JSON is read", async () => {
  assert.deepEqual(await readJson(post('{"a":1}')), { a: 1 });
  assert.equal(await readJson(post("nope")), null);
  assert.equal(await readJson(post('{"a":1}', "999999")), null);
  assert.equal(await readJson(new Request("http://x/", { method: "POST", body: "{}" })), null);
});

test("the daily limit resets the next day", () => {
  const now = Date.UTC(2030, 0, 1);
  for (let i = 0; i < DAILY_LIMIT; i++) assert.ok(allowCreate(now));
  assert.equal(allowCreate(now), false);
  assert.ok(allowCreate(now + 86_400_000));
});
