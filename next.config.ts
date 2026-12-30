import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep what people type in forms out of the terminal.
  logging: { serverFunctions: false },
  // Keep the project root here even if a parent folder has its own lockfile.
  turbopack: { root: __dirname },
};

export default nextConfig;
