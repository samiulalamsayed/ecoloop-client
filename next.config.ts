import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy API calls through this origin so the Better Auth session cookie
  // is first-party for the client domain.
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

  // Allow external category images from Cloudinary
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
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