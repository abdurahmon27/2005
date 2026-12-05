import type { NextConfig } from "next";
import nextra from "nextra";

const withNextra = nextra({
  // Nextra options
  defaultShowCopyCode: true,
  readingTime: true,
});

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "prod-files-secure.s3.us-west-2.amazonaws.com",
      },
    ],
    unoptimized: true,
    minimumCacheTTL: 60,
  },
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  turbopack: {
    resolveAlias: {
      // our <Mermaid> queues renders; the stock one races itself when several
      // diagrams on a page become visible at the same time
      "@theguild/remark-mermaid/mermaid": "./src/components/lab/mermaid.tsx",
    },
  },
  async rewrites() {
    return [
      // Timber is a static build in public/timber/play; Next serves no index.html for a folder by itself
      { source: "/timber/play", destination: "/timber/play/index.html" },
      // `curl -fsSL https://haywan.uz/nix.sh | bash` installs haywan-nix. The script
      // lives in that repo (bootstrap.sh); this only serves it, so there's one copy.
      {
        source: "/nix.sh",
        destination: "https://raw.githubusercontent.com/abdurahmon27/haywan-nix/main/bootstrap.sh",
      },
    ];
  },
  async redirects() {
    return [
      // the reading list moved into the lab, where it can keep changing
      { source: "/blog/books-and-docs", destination: "/lab/books", permanent: true },
    ];
  },
};

export default withNextra(nextConfig);
