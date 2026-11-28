import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production"
  ? "/elitex-media"
  : "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};
export default config;