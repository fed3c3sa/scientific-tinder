import type { NextConfig } from "next";

const repo = "scientific-tinder";
const isGhPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGhPages ? `/${repo}` : "",
  assetPrefix: isGhPages ? `/${repo}/` : "",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: isGhPages ? `/${repo}` : "" },
};

export default nextConfig;
