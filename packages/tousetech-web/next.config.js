/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Dental was removed; send old links to the home page.
  async redirects() {
    return [{ source: '/dental', destination: '/', permanent: false }];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
