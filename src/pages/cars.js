import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';
import groq from 'groq';
import { useRouter } from 'next/router';
import Product from '../components/home/Product';
import client, { siteSettingQuery } from '../utils/client';
import Booking from '../components/home/Booking';
import Seo from '../components/global/Seo';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});

const ourCars = ({ cars = [], siteSettings = {}, seoData }) => {
  const router = useRouter();
  const { occasion, from, to } = useMemo(() => router?.query, [router?.query]);
  console.log('occasion', occasion);
  console.log('from', from);
  console.log('to', to);

  return (
    <Layout
      heroBgImage="/images/vintage-car-rental2.jpg"
      pageName="Cars"
      data={siteSettings}
    >
      <Seo {...seoData} />
      <div>
        <Booking />
      </div>
      <Product hideButton products={cars} />
    </Layout>
  );
};

export async function getStaticProps() {
  const cars = await client.fetch(groq`
  *[_type == "car" && isFeatured && !(_id in path("drafts.**"))]  | order(_createdAt asc)
`);
  const siteSettings = await siteSettingQuery();
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "cars"][0] {...}
  `);
  return {
    props: {
      cars,
      siteSettings,
      seoData,
    },
  };
}

export default ourCars;
