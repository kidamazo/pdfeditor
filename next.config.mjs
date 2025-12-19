/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Fix for pdfjs-dist
    if (!isServer) {
      config.resolve.alias.canvas = false;
    }
    return config;
  },
}

export default nextConfig
