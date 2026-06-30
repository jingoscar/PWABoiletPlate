import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow images from Supabase Storage and Cloudflare R2
  images: {
    remotePatterns: [
      {
        // Supabase Storage
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        // Cloudflare R2 public bucket — replace with your actual R2 public URL host
        protocol: 'https',
        hostname: '*.r2.dev',
      },
    ],
  },
};

export default nextConfig;
