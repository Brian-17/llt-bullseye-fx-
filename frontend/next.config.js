/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/api/:path*', destination: 'http://localhost:8000/:path*' },
    ]
  },
  allowedDevOrigins: [
    '3000-cs-bb91e112-33e2-4412-8ee7-c5a901b58ff0.cs-europe-west1-onse.cloudshell.dev'
  ],
}
module.exports = nextConfig
