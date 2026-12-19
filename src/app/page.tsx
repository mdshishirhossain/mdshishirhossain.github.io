import { AiLab } from "@/components/site/ai-lab";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Featured } from "@/components/site/featured";
import { CaseStudies } from "@/components/site/case-studies";
import { Stack } from "@/components/site/stack";
import { Projects } from "@/components/site/projects";
import { Contact } from "@/components/site/contact";
import { profile } from "@/content/profile";
import { getRepos } from "@/lib/github";

export default async function Home() {
  const repos = await getRepos(profile.github.main, [`${profile.github.main}.github.io`]);
  return (
    <>
      <Header hasProjects={repos.length > 0} />
      <main>
        <Hero />
        <Featured />
        <AiLab />
        <CaseStudies />
        <Stack />
        <Projects repos={repos} />
        <Contact />
      </main>
      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.education}</span>
          <span>Built with Next.js, Tailwind CSS, shadcn/ui and Motion.</span>
        </div>
      </footer>
    </>
  );
}
