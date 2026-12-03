import { test } from "node:test";
import assert from "node:assert/strict";
import { pickRepos } from "../src/lib/github.ts";

const repo = (name, extra = {}) => ({
  name,
  html_url: `https://github.com/u/${name}`,
  description: null,
  language: null,
  stargazers_count: 0,
  fork: false,
  pushed_at: "2026-01-01T00:00:00Z",
  ...extra,
});

test("drops forks, sorts by pushed_at desc, caps at 6, maps nulls", () => {
  const raw = [
    repo("old", { pushed_at: "2025-01-01T00:00:00Z", stargazers_count: 3 }),
    repo("forked", { fork: true, pushed_at: "2026-09-09T00:00:00Z" }),
    repo("new", { pushed_at: "2026-06-01T00:00:00Z", description: "d", language: "Python" }),
    ...Array.from({ length: 6 }, (_, i) => repo(`r${i}`, { pushed_at: `2026-03-0${i + 1}T00:00:00Z` })),
  ];
  const out = pickRepos(raw);
  assert.equal(out.length, 6);
  assert.equal(out[0].name, "new");
  assert.deepEqual(out[0], { name: "new", url: "https://github.com/u/new", description: "d", language: "Python", stars: 0 });
  assert.ok(!out.some((r) => r.name === "forked"));
  assert.ok(!out.some((r) => r.name === "old"), "7th most recent is cut");
});
