import type { NextConfig } from "next";

/**
 * Static export for shared hosting (Namecheap cPanel / LiteSpeed).
 * `npm run build` writes the whole site to `out/` — upload its contents to
 * public_html. Redirects, clean URLs and caching live in public/.htaccess,
 * because a static export can't run server-side redirects.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // No image server on static hosting; source images are already optimised WebP/PNG.
    unoptimized: true,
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
