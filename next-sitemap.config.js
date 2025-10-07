const siteUrl = `https://www.luxurylimoland.com`;

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  sitemapSize: 3000,
  exclude: [
    '/sitemap.xml',
    '/about',
    '/blog',
    '/cars',
    '/contact',
    '/create-booking',
    '/gallery',
  ],
  robotsTxtOptions: {
    additionalSitemaps: [
      `${siteUrl}/sitemap.xml`,
      `${siteUrl}/post/sitemap.xml`,
      `${siteUrl}/car/sitemap.xml`,
    ],
  },
};
