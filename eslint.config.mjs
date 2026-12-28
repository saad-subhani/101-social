import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    "blob-report/**",
    // Locally mirrored third-party runtime assets (served as-is, not authored source).
    "public/wp-content/**",
    "public/wp-includes/**",
    "public/cf-fonts/**",
    "public/vendor/**",
  ]),
]);
