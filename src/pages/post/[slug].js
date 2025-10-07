import dynamic from 'next/dynamic';
import { PortableText } from '@portabletext/react';
import { MdDateRange } from 'react-icons/md';
import dayjs from 'dayjs';
import styled from 'styled-components';
import client, { siteSettingQuery } from '../../utils/client';

import Subtitle from '../../components/atoms/Subtitle';
import Description from '../../components/atoms/Description';
import { urlFor } from '../../components/global/SanityImage';
import Seo from '../../components/global/Seo';
import config from '../../utils/config';

const Wrapper = styled.div`
  background-image: url(${(props) => props.image});
`;
const Layout = dynamic(() => import('../../components/global/Layout'), {
  ssr: false,
});

function Post({ post, siteSettings = {} }) {
  if (!post) return null;
  const image = post?.image && urlFor(post.image.asset);
  return (
    <Layout hideHero data={siteSettings}>
      <Seo
        seoTitle={post?.title || ''}
        seoDescription={post.description}
        seoImage={image}
        keywords={post?.keywords || config.siteName}
      />
      <div>
        <Wrapper
          image={image || ''}
          className="relative bg-cover bg-center  bg-no-repeat h-[50vh] "
        >
          <div className="z-20 bg-black/40 absolute h-full w-full" />
          <div className="flex h-full justify-center items-center absolute  inset-0  z-20">
            <Subtitle hasTextWhite>{post?.title || ''}</Subtitle>
          </div>
        </Wrapper>
        <div className="max-w-screen-xl mx-auto px-4 md:py-20 py-12 space-y-8">
          <div className="flex items-start">
            <MdDateRange className="w-5 h-5 text-accent mr-2" />
            <time className="text-base font-medium text-accent font-secondary">
              {post?._createdAt &&
                dayjs(post?._createdAt).format('DD MMM YYYY')}
            </time>
          </div>
          <div className=" underline">
            <Subtitle>{post?.title || ''}</Subtitle>
          </div>
          <Description>{post?.description}</Description>
          <div className="">
            <article className="prose max-w-screen-xl prose:list-disc font-secondary prose-h1:text-brand marker:text-black prose-sm md:prose-lg">
              <PortableText value={post?.details} />
            </article>
          </div>
        </div>
      </div>
    </Layout>
  );
}
export async function getStaticPaths() {
  const blogs = await client.fetch(
    `*[_type == "blog" && defined(slug.current)][].slug.current`,
  );

  return {
    paths: blogs.map((slug) => ({ params: { slug } })),
    fallback: true,
  };
}
export async function getStaticProps(context) {
  // It's important to default the slug so that it doesn't return "undefined"
  const { slug = '' } = context.params;
  const post = await client.fetch(
    `
    *[_type == "blog" && slug.current == $slug][0]
  `,
    { slug },
  );
  const siteSettings = await siteSettingQuery();

  return {
    props: {
      post,
      siteSettings,
    },
  };
}

export default Post;
