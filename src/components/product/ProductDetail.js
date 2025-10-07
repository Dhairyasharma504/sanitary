import Link from 'next/link';
import React from 'react';

import { PortableText } from '@portabletext/react';
import Button from '../atoms/Button';
import Subtitle from '../atoms/Subtitle';
import ProductGallery from '../gallery/ProductGallery';

function ProductDetail({ car }) {
  // console.log(car, 'dd');
  return (
    <section>
      <div className="mx-auto xl:max-w-screen-xl px-2 py-8">
        <div className="my-8">
          <Subtitle> {car?.name}</Subtitle>
        </div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3 xl:grid-cols-4">
          <div className="md:col-span-2 xl:col-span-3">
            <div className="relative">
              <ProductGallery data={car} />
            </div>
          </div>

          <div className="space-y-6 md:cols-span-2">
            <div className="">
              <h3 className="md:text-3xl text-lg group-hover:underline group-hover:decoration-brand font-semibold text-brand leading-6 font-primary">
                {car?.name}
              </h3>
            </div>

            <h1 className="font-primary font-semibold text-lg text-primary">
              Rs. {car?.basePrice} / Base Price
            </h1>
            <ul className="flex flex-col py-3 bg-gray-200 rounded-md">
              {car?.specifications?.map((item) => (
                <div className="" key={item?._key}>
                  <li className="flex items-start justify-between  py-2 px-4">
                    <h3 className="text-base font-semibold text-black">
                      {item.label}:
                    </h3>
                    <div className="text-right">
                      <span className="text-sm font-normal text-black">
                        {item.detail}
                      </span>
                    </div>
                  </li>
                </div>
              ))}
            </ul>
            <div className="space-y-4">
              <Link href={`/create-booking?car=${car?.slug?.current}`}>
                <Button isFullWidth type="submit">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>{' '}
        <div className="lg:col-span-3 my-12">
          <div className="md:py-6 py-10">
            <article className="prose max-w-none prose:list-disc prose-h1:text-brand md:prose-h1:text-3xl prose-h1:text-xl marker:text-black font-secondary">
              <PortableText value={car?.details} />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
