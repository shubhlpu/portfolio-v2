import type { NextConfig } from 'next';

// The site is a static export, so it runs on GitHub Pages, Vercel, Netlify or any file host.
// On GitHub Pages project sites the app lives under /<repo>; the deploy workflow passes that in.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
