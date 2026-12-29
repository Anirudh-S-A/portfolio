import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }],
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // String plugin names (not imported functions) — required so the
    // config stays serialisable for Turbopack (Next 16 docs: mdx guide).
    remarkPlugins: ["remark-frontmatter", ["remark-gfm", { singleTilde: false }]],
    rehypePlugins: ["rehype-highlight"],
  },
});

export default withMDX(nextConfig);
