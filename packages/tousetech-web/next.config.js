/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Dental was removed; send old links to the home page.
  async redirects() {
    return [
      { source: '/dental', destination: '/', permanent: false },
      // The free audit became the free consult.
      { source: '/free-audit', destination: '/free-consult', permanent: true },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
