import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Photography is WebP under public/images; the two SVGs on the site are
    // logos, which next/image serves untouched (unoptimized) because the src
    // ends in ".svg" — so SVG pass-through through the optimizer stays off.
  },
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
