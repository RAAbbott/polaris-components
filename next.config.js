/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Plain static files in out/, served by the Cloudflare Worker (see wrangler.jsonc).
  output: 'export',
  webpack: (config, { isServer }) => {
    // Don't bundle fs/path for client-side - they're only needed for server-side component loading
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
      };
    }
    return config;
  }
};

module.exports = nextConfig;
