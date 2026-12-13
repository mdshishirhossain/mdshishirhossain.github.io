/**
 * Everything the portfolio says about its owner lives here.
 *
 * Only facts that can be checked are filled in. A field left `null` is not
 * shown on the site; fill it in and it appears. Nothing here is invented:
 * the NPIUB figures come from that project's own repository and live site.
 */
export const profile = {
  name: "Md. Shishir Hossain",
  // TODO(owner): confirm this title.
  role: "Full-stack web developer",
  intro:
    "I design and build web platforms end to end: the data model, the admin tools staff use every day, and the interface the public sees.",
  location: null as string | null,
  email: null as string | null,
  linkedin: null as string | null,
  github: {
    main: "mdshishirhossain",
    secondary: "mdshishirhossain05",
  },
  siteUrl: "https://mdshishirhossain.github.io",
};

export type Highlight = { title: string; body: string };

export const featured = {
  slug: "npiub",
  name: "NPI University of Bangladesh",
  kind: "University website & content management system",
  url: "https://npiub.edu.bd",
  launched: "December 2026",
  summary:
    "A complete redesign and rebuild of the university's public website, together with the admin panel its own staff use to keep every page, person and notice up to date.",
  role: "Design and development",
  images: {
    desktop: "/projects/npiub-home.webp",
    detail: "/projects/npiub-department.webp",
    mobile: "/projects/npiub-mobile.webp",
  },
  stats: [
    { value: "913", label: "automated tests" },
    { value: "2", label: "environments: review & live" },
    { value: "Auto", label: "deploy on every push" },
  ],
  highlights: [
    {
      title: "An admin panel staff actually run",
      body: "Faculties, departments, people, notices, galleries and page content are all edited from a Filament 4 panel, with roles, permissions and an activity log.",
    },
    {
      title: "Interface built to a design system",
      body: "Vue 3 components for the hero slider, search, galleries and section navigation on a Tailwind CSS 4 and Vite front end, tuned for phones first.",
    },
    {
      title: "Sharp images at every size",
      body: "Uploaded photographs are converted to responsive WebP sizes, so a phone downloads what it can show and a 2x screen never gets a stretched picture.",
    },
    {
      title: "Tested and shipped automatically",
      body: "Every push runs the full Pest suite, then deploys only the changed files to review and production, checks the live site and puts it back by itself if the check fails.",
    },
  ] satisfies Highlight[],
  stack: ["Laravel 12", "Filament 4", "PHP 8", "Vue 3", "TypeScript", "Tailwind CSS 4", "Vite", "MySQL", "Pest", "GitHub Actions"],
};

/** Grouped by what they are for; each one is used in work shown on this site. */
export const stack = [
  { group: "Backend", items: ["PHP", "Laravel", "Filament", "MySQL", "Livewire"] },
  { group: "Frontend", items: ["TypeScript", "Vue 3", "React", "Next.js", "Tailwind CSS"] },
  { group: "Quality", items: ["Pest", "Larastan", "Pint", "Playwright"] },
  { group: "Delivery", items: ["GitHub Actions", "Vite", "Linux hosting", "GitHub Pages"] },
];
