import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@hodos/shared"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
