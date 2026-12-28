import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Preserve the reference site's trailing-slash URLs; the proxy serves both forms.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
