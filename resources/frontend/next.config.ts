import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Set NEXT_PUBLIC_BASE_PATH='' for a site at the domain root (production); UAT lives under /thyaga.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '/thyaga',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
