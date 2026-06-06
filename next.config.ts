import type { NextConfig } from "next";
import path from "path";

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

export default nextConfig;
