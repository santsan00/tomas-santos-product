import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to /out,
// which Cloudflare Pages serves as-is.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
