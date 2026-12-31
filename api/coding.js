import { URL } from "node:url";
import { github, leetcode } from "../server/coding.js";
import { getLiveProfiles } from "../src/data/codingProfiles.js";

const providers = new Map([["github", github], ["leetcode", leetcode]]);
const cache = new Map();
const pending = new Map();

export default async function coding(req, res) {
  const id = new URL(req.url, "http://localhost").searchParams.get("platform");
  const username = getLiveProfiles().find(p => p.id === id)?.username.trim();
  const load = providers.get(id);
  function send(status, body) {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", status === 200 && !body.stale
      ? "public, max-age=30, s-maxage=300" : "no-store");
    res.end(JSON.stringify(body));
  }
  if (req.method !== "GET") return send(405, { error: "GET only" });
  if (!load || !username) return send(404, { error: "Profile not configured" });
  const key = id + ":" + username;
  const last = cache.get(key);
  if (last && Date.now() - last.updatedAt < 600000) return send(200, last);
  try {
    if (!pending.has(key)) {
      pending.set(key, load(username).then(data => {
        const result = { username, updatedAt: Date.now(), data };
        cache.set(key, result);
        return result;
      }).finally(() => pending.delete(key)));
    }
    send(200, await pending.get(key));
  } catch {
    if (last) return send(200, { ...last, stale: true });
    send(503, { error: "Statistics temporarily unavailable" });
  }
}
