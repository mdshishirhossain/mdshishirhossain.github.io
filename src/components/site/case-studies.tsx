import { ArrowUpRight, Info } from "lucide-react";
import { caseStudies } from "@/content/profile";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "./reveal";

export function CaseStudies() {
  return (
    <section id="more-work" aria-labelledby="more-work-title" className="scroll-mt-24 pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">More work</p>
          <h2 id="more-work-title" className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Two systems built for real people.
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Their code is private, so each one is written up as a case study: the problem, the decisions, the evidence and what it does not claim.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col rounded-3xl border border-border/70 bg-card p-7 transition hover:-translate-y-1 hover:border-violet-400/40">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">{c.kind} · {c.year}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      <a href={c.url} target="_blank" rel="noopener" className="after:absolute after:inset-0 after:rounded-3xl">
                        {c.name}
                        <span className="sr-only"> case study (opens in a new tab)</span>
                      </a>
                    </h3>
                  </div>
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{c.summary}</p>
                <p className="mt-4 text-sm"><span className="text-muted-foreground">My part:</span> {c.role}</p>
                <p className="mt-4 flex gap-2 rounded-2xl bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground">
                  <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
                  {c.status}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {c.stack.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full px-2.5 py-0.5 text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
