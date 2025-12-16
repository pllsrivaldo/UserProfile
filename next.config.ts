import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb', // Kita naikkan limitnya jadi 10 MB
    },
  },
  /* config options here */
};

export default nextConfig;