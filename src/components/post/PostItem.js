import dayjs from 'dayjs';
import Link from 'next/link';
import React from 'react';
import { MdDateRange } from 'react-icons/md';
import Button from '../atoms/Button';
import Description from '../atoms/Description';
import Title from '../atoms/Title';
import SanityImage from '../global/SanityImage';

function PostItem({ post }) {
  // console.log(post, 'post');
  const truncateString = (string = '', maxLength = 40) =>
    string.length > maxLength ? `${string.substring(0, maxLength)}…` : string;

  return (
    <div>
      <Link href={`/post/${post?.slug?.current}`}>
        <article className="overflow-hidden rounded shadow-md md:mx-1 xl:mx-5 my-2 md:my-2 xl:my-4 group border border-accent   ">
          {post?.image && (
            <SanityImage
              alt={post.title}
              src={post?.image}
              width={600}
              height={520}
              className="transition duration-700 ease-in-out group-hover:scale-105 md:h-60 h-52 md:max-h-60 max-h-52 object-cover"
            />
          )}

          <div className="p-4 md:p-4 xl:p-6 space-y-3">
            <div className="flex items-start">
              <MdDateRange className="w-4 h-4 text-accent mr-2" />
              <time className="text-sm font-medium text-accent font-secondary">
                {post?._createdAt &&
                  dayjs(post?._createdAt).format('DD MMM YYYY')}
              </time>
            </div>
            <div className="group-hover:underline">
              <Title textLight>{truncateString(post?.title, 20)}</Title>
            </div>{' '}
            <Description fontSecondary>
              {truncateString(post?.description, 74)}
            </Description>
            <div className="pt-2 md:pt-3">
              <Button isTransparent>Read more</Button>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
}

export default PostItem;
