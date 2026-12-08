import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

// Photos found in public/banners are used behind page titles (see the README there).
const banners = readdirSync("public/banners").filter((f) =>
  /\.(jpe?g|png|webp)$/.test(f)
);

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BANNERS: banners.join(",") },
};

export default nextConfig;
