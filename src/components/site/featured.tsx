import Image from "next/image";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { featured } from "@/content/profile";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "./reveal";

export function Featured() {
  return (
    <section id="work" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Featured work</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{featured.name}</h2>
            <div className="flex flex-wrap gap-2">
              <a
                href={featured.caseStudy}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                Case study <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={featured.url}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 px-4 py-2 text-sm transition hover:bg-muted"
              >
                Visit the live site <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">{featured.summary}</p>
        </Reveal>

        {/* Bento: the site on a desktop, a phone, the figures and what was built. */}
        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          <Reveal className="lg:col-span-4">
            <figure className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card p-2 shadow-2xl shadow-violet-500/5">
              <div className="overflow-hidden rounded-[1.25rem]">
                <Image
                  src={featured.images.desktop}
                  alt={`${featured.name} home page`}
                  width={1600}
                  height={1000}
                  priority
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="sr-only">The home page of npiub.edu.bd</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-2">
            {/* On a desktop the phone takes the height of the screenshot beside it. */}
            <figure className="relative mx-auto aspect-[9/16] w-full max-w-[18rem] overflow-hidden rounded-[2.25rem] border border-border/70 bg-card lg:aspect-auto lg:h-full lg:max-w-none">
              <Image
                src={featured.images.mobile}
                alt={`${featured.name} on a phone`}
                fill
                sizes="(min-width: 1024px) 33vw, 18rem"
                className="!inset-2 !h-[calc(100%-1rem)] !w-[calc(100%-1rem)] rounded-[1.8rem] object-cover object-top"
              />
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-2">
            <div className="grid h-full grid-cols-1 gap-3 rounded-3xl border border-border/70 bg-card p-5 sm:grid-cols-3 lg:grid-cols-1">
              {featured.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-muted/50 p-4">
                  <div className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-3xl font-semibold tracking-tight text-transparent">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="grid h-full gap-3 rounded-3xl border border-border/70 bg-card p-5 sm:grid-cols-2">
              {featured.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl p-3">
                  <h3 className="flex items-start gap-2 font-medium">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    {h.title}
                  </h3>
                  <p className="mt-2 pl-6 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-border/70 bg-card p-5">
              <span className="mr-2 text-sm text-muted-foreground">{featured.role} · built with</span>
              {featured.stack.map((t) => (
                <Badge key={t} variant="secondary" className="rounded-full px-3 py-1 text-xs">
                  {t}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
