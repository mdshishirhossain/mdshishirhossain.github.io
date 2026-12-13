import { ArrowUpRight, GitFork, Star } from "lucide-react";
import type { Repo } from "@/lib/github";
import { profile } from "@/content/profile";
import { Reveal } from "./reveal";
import { GitHubIcon } from "./icons";

export function Projects({ repos }: { repos: Repo[] }) {
  if (repos.length === 0) return null;
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Open source</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Recent projects.</h2>
            <a
              href={`https://github.com/${profile.github.main}?tab=repositories`}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <GitHubIcon className="size-4" /> All repositories
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.06}>
              <a
                href={r.homepage || r.url}
                target="_blank"
                rel="noopener"
                className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium">{r.name}</h3>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.description || "No description yet."}
                </p>
                <div className="mt-5 flex items-center gap-4 font-mono text-xs text-muted-foreground">
                  {r.language && <span>{r.language}</span>}
                  <span className="inline-flex items-center gap-1"><Star className="size-3.5" />{r.stars}</span>
                  <span className="inline-flex items-center gap-1"><GitFork className="size-3.5" />{r.forks}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
