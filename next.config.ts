import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML/CSS/JS to ./out, which GitHub
// Pages serves. Cache Components and Partial Prefetching need a server, so
// they stay off (see node_modules/next/dist/docs/app/guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
