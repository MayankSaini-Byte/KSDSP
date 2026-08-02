import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old Vite app still lives at the repo root (with its own lockfile)
  // until cutover — pin the workspace root to this directory so Next/Turbopack
  // doesn't try to infer it from the sibling lockfile.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
