import dynamic from 'next/dynamic';
import React from 'react';
import groq from 'groq';
import ContactUs from '../components/contact/ContactUs';
import Brands from '../components/home/Brands';
import Features from '../components/home/Features';
import Product from '../components/home/Product';
import Posts from '../components/post/Posts';
import client, { siteSettingQuery } from '../utils/client';
import Seo from '../components/global/Seo';
import Categories from '../components/home/Categories';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});
const AboutUs = dynamic(() => import('../components/home/AboutUs'), {
  ssr: false,
});

function IndexPage({ cars = [], blogs = [], siteSettings = {}, seoData }) {
  return (
    <Layout isHome data={siteSettings}>
      <Seo {...seoData} />
      {/* <Booking /> */}
      {/* <AboutUs data={siteSettings?.homeAbout} /> */}
      <Categories />
      <Product products={cars} />
      <Posts blogs={blogs} />
      <Features />
      <Brands brands={siteSettings?.brands || []} />
      <ContactUs />
    </Layout>
  );
}

export async function getStaticProps() {
  const siteSettings = await siteSettingQuery();
  const cars = await client.fetch(groq`
  *[_type == "car" && isFeatured && !(_id in path("drafts.**"))] [0..5] | order(_createdAt asc)
`);
  const blogs = await client.fetch(groq`
*[_type == "blog" && !(_id in path("drafts.**"))]| order(_createdAt desc)[0..5]
`);
  const seoData = await client.fetch(groq`
*[_type == "seo" && slug.current == "homepage"][0] {...}
`);
  return {
    props: {
      siteSettings,
      cars,
      blogs,
      seoData,
    },
  };
}

export default IndexPage;
