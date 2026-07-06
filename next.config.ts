import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages — emits an `out/` folder of HTML/CSS/JS.
  output: "export",

  // Static export cannot run the default Image Optimization loader, so serve
  // images as-is. Real images arrive later; slots are placeholders for now.
  images: {
    unoptimized: true,
  },

  // Emit `/route/index.html` instead of `/route.html`. Plays nicely with
  // Cloudflare Pages' default static routing and clean URLs.
  trailingSlash: true,
};

export default nextConfig;
