import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "./reveal";
import { GitHubIcon } from "./icons";

export function Contact() {
  const links = [
    profile.email && { href: `mailto:${profile.email}`, label: profile.email, Icon: Mail },
    { href: `https://github.com/${profile.github.main}`, label: `github.com/${profile.github.main}`, Icon: GitHubIcon },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", Icon: ArrowUpRight },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Mail }[];

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card px-6 py-16 text-center sm:px-16">
            <div aria-hidden className="absolute inset-x-0 -top-24 mx-auto h-48 w-2/3 rounded-full bg-violet-500/25 blur-[90px]" />
            <h2 className="relative text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Have a project in mind?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
              I take on websites, admin panels and the automation that keeps them running.
            </p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-3">
              {links.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-5 py-2.5 text-sm transition hover:bg-muted"
                >
                  <Icon className="size-4" /> {label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
