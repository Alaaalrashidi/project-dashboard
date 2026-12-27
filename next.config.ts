import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the project root here even if a parent folder has its own lockfile.
  turbopack: { root: __dirname },
};

export default nextConfig;
