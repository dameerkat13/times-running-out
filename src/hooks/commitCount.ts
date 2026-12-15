const GITHUB_API = "https://api.github.com";
const PER_PAGE = 100;
const CACHE_KEY = "v0id_gh_cache_v1";
export const CACHE_TTL_MS = 1000 * 60 * 30;

interface Commit {
  html_url: string;
  commit: {
    message: string;
    author: {
      name?: string;
      date?: string;
    } | null;
  };
}

interface CachePayload {
  timestamp: number;
  commits: Commit[];
}

const cacheKey = (username: string, repo: string): string =>
  `${CACHE_KEY}:${username}/${repo}`;

function readCache(key: string): Commit[] | null {
  try {
    const raw = sessionStorage.getItem(key);

    if (!raw) {
      return null;
    }

    const parsed: CachePayload = JSON.parse(raw);

    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }

    return parsed.commits;
  } catch {
    return null;
  }
}

function writeCache(key: string, commits: Commit[]): void {
  const payload: CachePayload = {
    timestamp: Date.now(),
    commits,
  };

  sessionStorage.setItem(key, JSON.stringify(payload));
}

export async function getCommits(
  username: string,
  repo: string,
): Promise<Commit[]> {
  const key = cacheKey(username, repo);
  const cached = readCache(key);

  if (cached) {
    return cached;
  }

  try {
    const data: Commit[] = [];

    for (let page = 1; ; page++) {
      const url = `${GITHUB_API}/repos/${username}/${repo}/commits?per_page=${PER_PAGE}&page=${page}`;
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`GitHub API error: ${res.status}`);
      }

      const batch: Commit[] = await res.json();
      data.push(...batch);

      if (batch.length < PER_PAGE) {
        break;
      }
    }

    writeCache(key, data);

    return data;
  } catch (err) {
    console.warn(err);

    return [];
  }
}

export function getNumCommits(commits: Commit[]): number {
  return commits.length;
}
