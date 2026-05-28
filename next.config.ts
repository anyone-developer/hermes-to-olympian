import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  transpilePackages: ["three"],
  turbopack: {
    resolveAlias: {
      three: "./node_modules/three",
    },
  },
  // API routes now handle proxying via ?url= param
};

export default nextConfig;
