/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'lh3.googleusercontent.com'],
  },
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  }
}

module.exports = nextConfig
