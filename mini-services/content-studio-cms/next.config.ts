import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Fix for monorepo/workspace setup: explicitly set the root to the CMS directory
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
