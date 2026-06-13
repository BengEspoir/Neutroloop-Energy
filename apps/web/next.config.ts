import type { NextConfig } from 'next';
import { join } from 'node:path';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com'
      }
    ]
  },
  outputFileTracingRoot: join(process.cwd(), '../..'),
  reactStrictMode: true
};

export default nextConfig;
