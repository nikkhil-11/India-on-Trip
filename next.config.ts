import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Site photography ships as SVG (a JPEG embedded in an XML envelope), by
    // the owner's decision on 2026-12-04. next/image refuses SVG unless this
    // flag is set, and even with it set the optimizer is skipped: SVGs are
    // passed through at full size, so no AVIF and no per-breakpoint resize.
    // The flag is "dangerous" because an SVG can carry script and is served
    // from our own origin, so the CSP below neuters anything an untrusted file
    // might contain, and the sandbox blocks script outright.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy:
      "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; script-src 'none'; sandbox;",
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
