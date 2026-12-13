# mdshishirhossain.github.io

Personal portfolio of Md. Shishir Hossain.

- **Stack:** Next.js 16 (static export), React 19, Tailwind CSS 4, shadcn/ui (Base UI), Motion, Lucide.
- **Content:** everything the site says is in `src/content/profile.ts`. A field left `null` is not shown.
- **Recent projects** are read from the GitHub API at build time.
- **Publishing:** `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` and once a week, so a public repository given the GitHub topic `portfolio` appears on its own.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```
