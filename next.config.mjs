/** @type {import('next').NextConfig} */
const nextConfig = {
  // Blocks the whole site from search engine indexing (applies to every
  // route and asset, and cannot be overridden by page-level metadata).
  // TODO(go-live): remove this headers() block when the client signs off.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
          },
        ],
      },
    ];
  },
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.hcahealthcare.co.uk" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
