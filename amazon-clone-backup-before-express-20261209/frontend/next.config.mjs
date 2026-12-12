/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@kartly/database', '@kartly/shared'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
