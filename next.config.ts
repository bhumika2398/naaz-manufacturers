import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Owner photos (JPG/WebP) in /public/images are served as AVIF/WebP automatically.
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    // Pin the workspace root (ignore stray lockfiles in parent folders).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
