// src/hooks/useCommitCount.ts
import { useEffect, useState } from "react";

const REFRESH_MS = 10 * 60 * 1000;
const LAST_PAGE = /[?&]page=(\d+)>;\s*rel="last"/;

interface Entry {
  count: number;
  fetchedAt: number;
}

const memory = new Map<string, Entry>();
const inFlight = new Map<string, Promise<Entry>>();

function readCache(key: string): Entry | null {
  const hit = memory.get(key);
  if (hit) return hit;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const entry = JSON.parse(raw) as Entry;
      memory.set(key, entry);
      return entry;
    }
  } catch {
    /* storage unavailable or corrupt: treat as a cache miss */
  }
  return null;
}

function fetchCount(key: string, owner: string, repo: string): Promise<Entry> {
  const pending = inFlight.get(key);
  if (pending) return pending;

  const request = fetch(
    `https://api.github.com/repos/${owner}/${repo}/commits?per_page=1`,
    { headers: { Accept: "application/vnd.github+json" } },
  )
    .then(async (res) => {
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
      const last = res.headers.get("Link")?.match(LAST_PAGE);
      const count = last ? Number(last[1]) : (await res.json()).length;
      const entry: Entry = { count, fetchedAt: Date.now() };
      memory.set(key, entry);
      try {
        localStorage.setItem(key, JSON.stringify(entry));
      } catch {
        /* quota exceeded or storage disabled: memory cache still applies */
      }
      return entry;
    })
    .finally(() => inFlight.delete(key));

  inFlight.set(key, request);
  return request;
}

export function commitCount(owner: string, repo: string): number | null {
  const key = `commits:${owner}/${repo}`;
  const [count, setCount] = useState<number | null>(
    () => readCache(key)?.count ?? null,
  );

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      try {
        const { count } = await fetchCount(key, owner, repo);
        if (active) setCount(count);
      } catch (error) {
        console.error(error);
      }
    };

    const cached = readCache(key);
    if (!cached || Date.now() - cached.fetchedAt >= REFRESH_MS) void refresh();

    const id = setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, REFRESH_MS);

    return () => {
      active = false;
      clearInterval(id);
    };
  }, [key, owner, repo]);

  return count;
}
