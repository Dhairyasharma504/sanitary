/** @type {import('next').NextConfig} */
const redirects = require('./redirects');

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.sanity.io'],
  },
  async redirects() {
    const allRedirects = await redirects();
    return allRedirects;
  },
};

module.exports = nextConfig;
