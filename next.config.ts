import type { NextConfig } from "next";

import withMarkdoc from "@markdoc/next.js";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdoc"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default withMarkdoc({
  schemaPath: "./markdoc",
  nextjsExports: ["metadata", "revalidate", "dynamic", "runtime"],
})(nextConfig);
