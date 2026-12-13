import { Code2, Rocket, ServerCog, ShieldCheck } from "lucide-react";
import { stack } from "@/content/profile";
import { Reveal } from "./reveal";

const icons = { Backend: ServerCog, Frontend: Code2, Quality: ShieldCheck, Delivery: Rocket } as const;

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Stack</p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Tools I ship with.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g, i) => {
            const Icon = icons[g.group as keyof typeof icons] ?? Code2;
            return (
              <Reveal key={g.group} delay={i * 0.06}>
                <div className="group h-full rounded-3xl border border-border/70 bg-card p-6 transition hover:-translate-y-1 hover:border-violet-400/40">
                  <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-violet-400">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-medium">{g.group}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
