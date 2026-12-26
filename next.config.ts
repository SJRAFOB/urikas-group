import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/** Protections envoyées avec chaque page. */
const securityHeaders = [
  // Interdit d'afficher nos pages dans un cadre sur un autre site.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** Démonstration GitHub Pages : fichiers fixes, sans serveur. Voir scripts/finish-demo.mjs. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;
const demoConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { loader: "custom", loaderFile: "./src/config/demo-image-loader.ts" },
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(basePath
    ? demoConfig
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default createNextIntlPlugin()(nextConfig);
