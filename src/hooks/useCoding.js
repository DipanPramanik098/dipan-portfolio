import { useEffect, useState } from "react";
import { getLiveProfiles } from "../data/codingProfiles";

const profiles = getLiveProfiles().filter(p => ["github", "leetcode"].includes(p.id));
const key = p => "coding:v1:" + p.id + ":" + p.username.trim();

function read(profile) {
  try {
    const saved = JSON.parse(localStorage.getItem(key(profile)));
    if (saved?.username === profile.username.trim() && saved.data && saved.updatedAt)
      return { ...saved, stale: true };
  } catch { /* Storage may be disabled. */ }
  return {};
}

// Called once in App so About and Coding always share the same snapshot.
export default function useCoding() {
  const [stats, setStats] = useState(() => Object.fromEntries(
    profiles.map(p => [p.id, read(p)])
  ));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const running = new Set();
    async function refresh(profile) {
      const { id } = profile;
      if (running.has(id)) return;
      running.add(id);
      try {
        const res = await fetch("/api/coding?platform=" + id, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(25000)]),
        });
        if (!res.ok) throw new Error("Unavailable");
        const result = await res.json();
        if (controller.signal.aborted) return;
        if (result.username !== profile.username.trim() || !result.data) throw new Error("Invalid profile");
        setStats(old => ({ ...old, [id]: result }));
        try { localStorage.setItem(key(profile), JSON.stringify(result)); }
        catch { /* Continue with the in-memory result. */ }
      } catch {
        if (!controller.signal.aborted)
          setStats(old => ({ ...old, [id]: { ...old[id], stale: true, failed: true } }));
      } finally {
        running.delete(id);
      }
    }
    function sync() {
      if (!document.hidden) profiles.forEach(refresh);
    }
    sync();
    const interval = setInterval(sync, 900000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      controller.abort();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [attempt]);

  return { stats, retry: () => setAttempt(value => value + 1) };
}
