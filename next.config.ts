import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['cdn.dummyjson.com'],
  },
  serverExternalPackages: ['firebase-admin', '@google-cloud/firestore'],
};

export default nextConfig;
