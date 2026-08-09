import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Forces Next.js to compile static HTML/CSS/JS files
  images: {
    unoptimized: true, // Required for static exports
  },
};

export default nextConfig;
