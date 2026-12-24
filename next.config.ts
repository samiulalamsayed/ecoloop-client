import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy API calls through this origin so the Better Auth session cookie
  // is first-party for the client domain. The frontend
  // (ecoloop-client-*.vercel.app) and backend (ecoloop-server.vercel.app)
  // are different sites, so a directly-set backend cookie (SameSite=Lax)
  // is never sent back on cross-site fetch/XHR requests and src/proxy.ts
  // cannot see the session. Rewriting /api/* to the backend makes the
  // browser talk only to its own origin; cookies then persist normally.
  // API_URL is server-only; NEXT_PUBLIC_API_URL is the fallback for
  // deployments that only set that variable.
  async rewrites() {
    const apiUrl = (
      process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL
    )?.replace(/\/+$/, "");

    if (!apiUrl) {
      return [];
    }

    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
