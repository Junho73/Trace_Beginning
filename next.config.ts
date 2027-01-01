import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Every picture is small and already sized, so no image server is needed.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
