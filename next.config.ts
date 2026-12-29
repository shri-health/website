import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=1 builds a static export for https://shri-health.github.io/website/
 * (see .github/workflows/pages.yml). GitHub Pages has no server, so that build
 * turns off what needs one: the image optimizer, response headers, and the
 * enquiry server action (swapped for a WhatsApp hand-off). Without it, this is
 * the normal Next.js build.
 *
 * Cache Components is off in both: static export doesn't support it, and it
 * rejects the `dynamic = "force-static"` the metadata routes need for export.
 */
const pages = process.env.GITHUB_PAGES === "1";
const basePath = pages ? "/website" : "";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
      }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
        // Pages renamed in the revamp keep their old links working.
        async redirects() {
          return [
            { source: "/plans", destination: "/subscriptions", permanent: true },
            { source: "/about", destination: "/team", permanent: true },
            { source: "/contact", destination: "/#enquiry", permanent: true },
          ];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    ...(pages && { resolveAlias: { "@/actions/enquiry": "./src/actions/enquiry.static.ts" } }),
  },
};

export default nextConfig;
