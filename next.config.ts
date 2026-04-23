import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static Export configuration - Ready for Cloudflare Pages drag-and-drop or Git connection
  output: 'export',
  images: {
    unoptimized: true, // Required for static export build
  },
  // Standard corporate configuration
  reactStrictMode: true,
};

export default nextConfig;
