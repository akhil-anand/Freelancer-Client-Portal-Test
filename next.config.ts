import type { NextConfig } from "next";

const pagesPath = process.env.PAGES_BASE_PATH;
const nextConfig: NextConfig = {
  ...(pagesPath !== undefined && {
    output: "export" as const,
    basePath: pagesPath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: pagesPath === undefined,
  partialPrefetching: pagesPath === undefined,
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
