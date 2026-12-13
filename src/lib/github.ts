export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

/** Only repositories carrying this topic on GitHub are shown, so practice repos stay off the site. */
export const SHOWCASE_TOPIC = "portfolio";

/**
 * The owner's public repositories, read once at build time. The scheduled
 * build (.github/workflows/deploy.yml) refreshes them, so a new project
 * appears without anyone editing the site: give a repository the topic
 * "portfolio" on GitHub and it is listed after the next build. With no such
 * repository, or if GitHub cannot be reached, the section is left out rather
 * than the build failing.
 */
export async function getRepos(user: string, exclude: string[] = []): Promise<Repo[]> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers });
    if (!res.ok) return [];
    const data = (await res.json()) as ApiRepo[];
    return data
      .filter((r) => !r.fork && !r.archived && (r.topics ?? []).includes(SHOWCASE_TOPIC) && !exclude.includes(r.name) && r.name.toLowerCase() !== user.toLowerCase())
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}
