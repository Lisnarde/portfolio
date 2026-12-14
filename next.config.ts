import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/paths";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: BASE_PATH, // nom du dépôt GitHub, défini dans src/lib/paths.ts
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
