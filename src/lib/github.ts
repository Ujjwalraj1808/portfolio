/** Build-time fetch of public repositories. Any failure yields [] and the section hides itself. */

export interface Repo {
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
}

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
}

/** Non-fork repos, most recently pushed first, at most `limit`. */
export function pickRepos(raw: ApiRepo[], limit = 6): Repo[] {
  return raw
    .filter((r) => !r.fork)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, limit)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description ?? "",
      language: r.language ?? "",
      stars: r.stargazers_count,
    }));
}

export async function fetchRepos(user: string): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ujjwalraj.in-build",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers });
    if (!res.ok) {
      console.warn(`[github] ${res.status} ${res.statusText}: GitHub section will be hidden`);
      return [];
    }
    return pickRepos((await res.json()) as ApiRepo[]);
  } catch (err) {
    console.warn(`[github] request failed: ${(err as Error).message}: GitHub section will be hidden`);
    return [];
  }
}
