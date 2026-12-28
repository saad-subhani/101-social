import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/api/mirror": ["./src/mirror-pages/**/*.html"],
  },
  // Preserve the reference site's trailing-slash URLs; the proxy serves both forms.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
