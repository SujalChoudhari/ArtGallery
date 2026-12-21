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
  async redirects() {
    return [
      { source: "/sale", destination: "/works", permanent: true },
      {
        source: "/available",
        destination: "/works",
        permanent: true,
      },
      {
        source: "/for-sale",
        destination: "/works",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/works",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
