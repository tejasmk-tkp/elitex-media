import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/elitex-media",
  images: { unoptimized: true },
};
export default config;