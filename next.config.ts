import type { NextConfig } from "next";
import path from "path";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL ?? "http://localhost:8055";
const directus = new URL(directusUrl);

// Next.js 16 blocks optimizing images whose host resolves to a private/local IP
// (SSRF protection). A local Directus (localhost:8055) trips this, so allow it
// only when Directus is local — never in production where it points to a domain.
const directusIsLocal =
  directus.hostname === "localhost" || directus.hostname === "127.0.0.1";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Allow the dev server to be reached through an ngrok tunnel. Without this,
  // Next.js 16 blocks cross-origin dev requests, so client JS never hydrates and
  // framer-motion content stays at its initial opacity:0 (page looks empty).
  // Wildcards match any ngrok session subdomain, so no need to update per run.
  allowedDevOrigins: [
    "**.ngrok-free.dev",
    "**.ngrok-free.app",
    "**.ngrok.dev",
    "**.ngrok.app",
    "**.ngrok.io",
  ],
  images: {
    dangerouslyAllowLocalIP: directusIsLocal,
    remotePatterns: [
      {
        protocol: directus.protocol.replace(":", "") as "http" | "https",
        hostname: directus.hostname,
        port: directus.port,
        pathname: "/assets/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
