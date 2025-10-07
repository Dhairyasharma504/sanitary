import React from 'react';
import dynamic from 'next/dynamic';
import groq from 'groq';
import Subtitle from '../components/atoms/Subtitle';
import Description from '../components/atoms/Description';
import client, { siteSettingQuery } from '../utils/client';
import PostItem from '../components/post/PostItem';
import { urlFor } from '../components/global/SanityImage';
import Seo from '../components/global/Seo';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});
function blog({ blogs, siteSettings = {}, blogContent, seoData }) {
  // console.log(blogs, 'blogs');
  return (
    <Layout
      heroBgImage={blogContent && urlFor(blogContent.image)}
      data={siteSettings}
    >
      <Seo {...seoData} />
      <div className="container mx-auto pb-14  md:pb-20">
        <div className="text-center md:space-y-3 space-y-3 px-6">
          <Subtitle>Our Blog</Subtitle>
          <Description fontSecondary fontWeight>
            From spy shots to new releases to auto show coverage
          </Description>
        </div>
        <div className="grid grid-cols-1 xl:gap-5 md:gap-4 gap-6 md:grid-cols-3 md:px-4 xl:0 px-6 pt-7">
          {blogs.map((post) => (
            <PostItem post={post} key={post._id} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  const blogs = await client.fetch(groq`
*[_type == "blog" && !(_id in path("drafts.**"))]| order(_createdAt desc)
`);
  const siteSettings = await siteSettingQuery();
  const blogContent =
    await client.fetch(`*[_type == "page" && slug.current == "blog"][0]
  `);
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "blog"][0] {...}
  `);
  return {
    props: {
      seoData,
      blogs,
      siteSettings,
      blogContent,
    },
  };
}
export default blog;
