/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@lexisai/ui', '@lexisai/types', '@lexisai/db'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client'],
  },
};

module.exports = nextConfig;
