import dynamic from 'next/dynamic';
import React from 'react';
import groq from 'groq';
import Gallery from '../components/gallery/Gallery';
import client, { siteSettingQuery } from '../utils/client';
import { urlFor } from '../components/global/SanityImage';
import Seo from '../components/global/Seo';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});

const galleryPage = ({ siteSettings = {}, gallery, seoData }) => {
  return (
    <Layout data={siteSettings} heroBgImage={gallery && urlFor(gallery.image)}>
      <Seo {...seoData} />
      <Gallery data={siteSettings?.gallery.images || []} />
    </Layout>
  );
};

export async function getStaticProps() {
  const siteSettings = await siteSettingQuery();
  const gallery =
    await client.fetch(`*[_type == "page" && slug.current == "gallery"][0]
  `);
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "gallery"][0] {...}
  `);
  return {
    props: {
      siteSettings,
      gallery,
      seoData,
    },
  };
}
export default galleryPage;
