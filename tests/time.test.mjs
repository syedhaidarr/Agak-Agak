import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDistanceToNow } from "../src/lib/time.ts";

test("baru ni for very recent", () => {
  assert.equal(formatDistanceToNow(new Date().toISOString()), "baru ni");
});

test("minutes ago", () => {
  const iso = new Date(Date.now() - 5 * 60000).toISOString();
  assert.equal(formatDistanceToNow(iso), "5 minit lalu");
});

test("hours ago", () => {
  const iso = new Date(Date.now() - 3 * 3600000).toISOString();
  assert.equal(formatDistanceToNow(iso), "3 jam lalu");
});

test("days ago", () => {
  const iso = new Date(Date.now() - 2 * 86400000).toISOString();
  assert.equal(formatDistanceToNow(iso), "2 hari lalu");
});

test("invalid date is empty", () => {
  assert.equal(formatDistanceToNow("not-a-date"), "");
});
