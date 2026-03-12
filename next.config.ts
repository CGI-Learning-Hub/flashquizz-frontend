import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@cgi-learning-hub'],
  output: 'standalone',
  logging: {
    fetches: {
      fullUrl: process.env.DEBUG === 'true',
    },
  },
};

export default nextConfig;
