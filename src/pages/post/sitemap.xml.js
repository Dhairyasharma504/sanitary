import { getServerSideSitemapLegacy } from 'next-sitemap';
import groq from 'groq';
import client from '../../utils/client';
import config from '../../utils/config';

const { siteUrl } = config;

export const getServerSideProps = async (ctx) => {
  const query = groq`*[_type == "blog" && defined(slug.current)][].slug.current`;
  const data = await client.fetch(query);
  const fields = data?.map((item) => {
    if (!item) return null;
    return {
      loc: `${siteUrl}/post/${item}`,
      lastmod: new Date().toISOString(),
    };
  });
  console.log(fields, 'paths');

  return getServerSideSitemapLegacy(ctx, fields);
};

// Default export to prevent next.js errors
export default function PostSitemap() {}
