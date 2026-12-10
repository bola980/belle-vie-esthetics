import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export: the linked Vercel project builds with
     `npm run build` and serves the `out` directory. */
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
