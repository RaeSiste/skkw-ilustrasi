import type { NextConfig } from "next";
const figma = Boolean(process.env.FIGMA);
const figmaHost = process.env.FIGMA_PUBLIC_URL ? new URL(process.env.FIGMA_PUBLIC_URL).hostname : undefined;
const nextConfig: NextConfig = {
  devIndicators: false,
  ...(figma ? { output: "standalone" as const } : {}),
  ...(figmaHost ? { allowedDevOrigins: [figmaHost] } : {}),
  turbopack: { root: import.meta.dirname, rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};
export default nextConfig;
