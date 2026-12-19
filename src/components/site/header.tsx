"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./theme";
import { GitHubIcon } from "./icons";

const links = [
  { href: "#work", label: "Work" },
  { href: "#ai", label: "AI Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header({ hasProjects = true }: { hasProjects?: boolean }) {
  const { scrollY } = useScroll();
  const border = useTransform(scrollY, [0, 80], ["rgba(127,127,127,0)", "rgba(127,127,127,0.18)"]);
  return (
    <motion.header
      style={{ borderColor: border }}
      className="fixed inset-x-0 top-0 z-50 border-b bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-white">
            SH
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {links.filter((l) => hasProjects || l.href !== "#projects").map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#ai" className="px-2 py-2 text-sm font-medium md:hidden">AI Lab</a>
          <a
            href={`https://github.com/${profile.github.main}`}
            target="_blank"
            rel="noopener"
            aria-label="GitHub profile"
            className="grid size-9 place-items-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
