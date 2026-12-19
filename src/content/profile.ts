/**
 * Everything the portfolio says about its owner lives here.
 *
 * Only facts that can be checked are filled in. A field left `null` is not
 * shown on the site; fill it in and it appears. Nothing here is invented:
 * the NPIUB figures come from that project's own repository and live site.
 */
export const profile = {
  name: "Md. Shishir Hossain",
  // Taken from the owner's GitHub profile README (mdshishirhossain/mdshishirhossain).
  role: "Web, mobile & applied AI developer",
  intro:
    "I build software around practical problems: a university's public website and the panel its staff run, live tracking for campus buses, and a fieldwork tool for a research study. My AI lab explores route planning, support automation and document retrieval.",
  education: "BSc in Computer Science and Engineering, NPI University of Bangladesh (2026)",
  location: null as string | null,
  email: "mdshishirhossain3@gmail.com" as string | null,
  linkedin: "https://www.linkedin.com/in/md-shishir-hossain-8a7260196/" as string | null,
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
  role: "Website developer · June 2026 to present",
  caseStudy: "https://github.com/mdshishirhossain/mdshishirhossain/blob/main/projects/npiub-website.md",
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

export type CaseStudy = {
  name: string;
  kind: string;
  year: string;
  summary: string;
  role: string;
  /** Plainly stated, so nobody mistakes a write-up for a live demo. */
  status: string;
  stack: string[];
  url: string;
};

/** Written up in full in the owner's profile repository; summaries follow those write-ups. */
export const caseStudies: CaseStudy[] = [
  {
    name: "UniBus Live",
    kind: "Real-time university transport platform",
    year: "2026",
    summary:
      "Passengers see which bus is on which trip and when it should reach their stop. Drivers run trips from a phone, administrators manage routes, stops and schedules, and every position records which feed it came from.",
    role: "Web, API and mobile workflows on a final-year team project",
    status: "Pilot-tested and shown at the university fair. The hosted backend is offline, so there is no live demo.",
    stack: ["Next.js", "React Native", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "Socket.IO"],
    url: "https://github.com/mdshishirhossain/mdshishirhossain/blob/main/projects/unibus-live.md",
  },
  {
    name: "Nirapod",
    kind: "Research survey and fieldwork platform",
    year: "2026",
    summary:
      "A Bangla-first questionnaire for a university study, with explicit consent, progress that survives a lost connection, supervisor review, and research exports whose columns and codebook come from one definition.",
    role: "Questionnaire, offline recovery, supervisor tools and exports",
    status: "In use for research fieldwork. Participant data is private, so it is not a public demo.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    url: "https://github.com/mdshishirhossain/mdshishirhossain/blob/main/projects/nirapod-survey.md",
  },
];

/** Grouped by what they are for; each one is used in at least one project on this site, not all in every one. */
export const stack = [
  { group: "Backend", items: ["PHP", "Laravel", "Filament", "Node.js", "Express", "MySQL", "PostgreSQL", "Prisma"] },
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue 3", "React Native", "Tailwind CSS"] },
  { group: "Real-time", items: ["Socket.IO", "Redis"] },
  { group: "Quality", items: ["Pest", "Larastan", "Pint", "Playwright"] },
  { group: "Delivery", items: ["GitHub Actions", "Vite", "Linux hosting", "GitHub Pages"] },
];
