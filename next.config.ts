import type { NextConfig } from "next";
import "@cloudflare/next-on-pages";

const nextConfig = {
  output: 'export', // Tells Next.js to output pure HTML/CSS/JS
  images: {
    unoptimized: true, // Prevents build errors by disabling the Node.js image server
  },
};

module.exports = nextConfig;

export default nextConfig;
