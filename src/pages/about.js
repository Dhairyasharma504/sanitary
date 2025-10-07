import dynamic from 'next/dynamic';
import React from 'react';
import groq from 'groq';
import WhyChooseUs from '../components/home/WhyChooseUs';
import client, { aboutQuery, siteSettingQuery } from '../utils/client';
import { urlFor } from '../components/global/SanityImage';
import Seo from '../components/global/Seo';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});

function About({ siteSettings = {}, about = {}, seoData }) {
  return (
    <Layout heroBgImage={about && urlFor(about.image)} data={siteSettings}>
      <Seo {...seoData} />
      <WhyChooseUs data={about} />
    </Layout>
  );
}
export async function getStaticProps() {
  const siteSettings = await siteSettingQuery();
  const about = await aboutQuery();
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "blog"][0] {...}
  `);
  return {
    props: {
      siteSettings,
      about,
      seoData,
    },
  };
}
export default About;
