import { NextSeo } from 'next-seo';
import config from '../../utils/config';
import { urlFor } from './SanityImage';

function SEO({ seoTitle, seoDescription, seoImage, keywords }) {
  const pageTitle = seoTitle
    ? `${seoTitle} | ${config.siteName}`
    : `${config.siteName}`;
  return (
    <NextSeo
      title={pageTitle}
      description={seoDescription}
      openGraph={{
        title: pageTitle,
        seoDescription,
        images: [
          {
            url:
              (seoImage && seoImage.asset && urlFor(seoImage.asset)) ||
              seoImage,
            alt: pageTitle,
            width: 1200,
            height: 628,
          },
        ],
        site_name: `${config.siteName}`,
      }}
      twitter={{
        cardType: 'summary_large_image',
        site: '@luxurylimoland',
      }}
      additionalMetaTags={[
        {
          name: 'keywords',
          content: keywords || 'luxurylimoland',
        },
      ]}
    />
  );
}

export default SEO;
