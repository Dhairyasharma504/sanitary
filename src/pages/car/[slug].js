import dynamic from 'next/dynamic';
import client, { siteSettingQuery } from '../../utils/client';
import config from '../../utils/config';
import Seo from '../../components/global/Seo';
import ProductDetail from '../../components/product/ProductDetail';
import { urlFor } from '../../components/global/SanityImage';

const Layout = dynamic(() => import('../../components/global/Layout'), {
  ssr: false,
});

function Car({ car, siteSettings = {} }) {
  const image = car?.featuredImage && urlFor(car.featuredImage.asset);
  if (!car) return null;
  return (
    <Layout hideHero pageName={car?.title} data={siteSettings}>
      <Seo
        seoTitle={car.name}
        seoDescription={car.description}
        seoImage={image}
        keywords={car?.keywords || config.siteName}
      />
      <div className="mx-auto px-4">
        <ProductDetail car={car} />
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const cars = await client.fetch(
    `*[_type == "car" && defined(slug.current)][].slug.current`,
  );

  return {
    paths: cars.map((slug) => ({ params: { slug } })),
    fallback: true,
  };
}

export async function getStaticProps(context) {
  // It's important to default the slug so that it doesn't return "undefined"
  const { slug = '' } = context.params;
  const car = await client.fetch(
    `*[_type == "car" && slug.current == $slug][0]`,
    { slug },
  );
  const siteSettings = await siteSettingQuery();

  return {
    props: {
      car,
      siteSettings,
    },
  };
}

export default Car;
