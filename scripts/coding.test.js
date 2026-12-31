import test from "node:test";
import assert from "node:assert/strict";
import { github, leetcode } from "../server/coding.js";
import handler from "../api/coding.js";

function respond(body) {
  return { ok: true, json: async () => body };
}

test("GitHub sums all pages and keeps profile when events fail", async t => {
  t.mock.method(globalThis, "fetch", async url => {
    if (url.includes("/events/")) throw new Error("Offline");
    if (url.includes("/repos?")) return respond(Array(url.endsWith("=1") ? 100 : 1).fill({ stargazers_count: 2 }));
    return respond({ public_repos: 101, followers: 0, following: 1 });
  });
  const result = await github("test");
  assert.equal(result.stars, 202);
  assert.equal(result.followers, 0);
  assert.equal(result.activity, null);
});

test("LeetCode keeps attended contests, sorts by date and preserves zero", async t => {
  t.mock.method(globalThis, "fetch", async (_, options) => {
    const { query } = JSON.parse(options.body);
    if (query.includes("matchedUser")) return respond({ data: {
      matchedUser: { submitStatsGlobal: { acSubmissionNum: [{ difficulty: "All", count: 0 }] } },
    } });
    const row = time => ({ attended: true, rating: 1520.7, contest: { title: "Contest", startTime: time } });
    return respond({ data: { userContestRankingHistory: [row(2), { attended: false }, row(1)] } });
  });
  const result = await leetcode("test");
  assert.equal(result.counts.All, 0);
  assert.deepEqual(result.history.map(row => row.time), [1, 2]);
  assert.equal(result.history[0].rating, 1521);
});

test("Missing LeetCode data must not become zero solved", async t => {
  t.mock.method(globalThis, "fetch", async () => respond({ data: { matchedUser: null } }));
  await assert.rejects(leetcode("test"));
});

test("Unknown providers never trigger external requests", async t => {
  const spy = t.mock.method(globalThis, "fetch", async () => respond({}));
  const response = { setHeader() {}, end() {} };
  await handler({ method: "GET", url: "/api/coding?platform=unknown" }, response);
  assert.equal(response.statusCode, 404);
  assert.equal(spy.mock.callCount(), 0);
});
