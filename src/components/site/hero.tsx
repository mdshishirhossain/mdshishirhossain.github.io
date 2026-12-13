"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, featured } from "@/content/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const item = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Grid and two soft lights behind the headline. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-24 -z-10 h-[28rem] w-[28rem] -translate-x-[70%] rounded-full bg-violet-500/25 blur-[110px]"
        animate={{ x: ["-70%", "-55%", "-70%"], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-40 -z-10 h-[24rem] w-[24rem] -translate-x-[5%] rounded-full bg-cyan-400/20 blur-[110px]"
        animate={{ x: ["-5%", "-20%", "-5%"], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="mx-auto max-w-6xl px-5"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      >
        <motion.a
          variants={item}
          href={featured.url}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 py-1 pl-1 pr-3 text-xs text-muted-foreground backdrop-blur transition hover:text-foreground"
        >
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-500">Live</span>
          {featured.name}, launched {featured.launched}
          <ArrowUpRight className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>

        <motion.h1 variants={item} className="mt-7 max-w-4xl text-balance text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
          {profile.name}
          <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
            {profile.role}.
          </span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-5 text-sm")}>
            See the work <ArrowRight className="size-4" />
          </a>
          <a href="#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-5 text-sm")}>
            Get in touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
