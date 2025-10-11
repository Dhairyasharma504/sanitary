import React from 'react';
import Link from 'next/link';
import SanityImage from '../global/SanityImage';

function ProductCard({ product }) {
  const truncateString = (string = '', maxLength = 40) =>
    string.length > maxLength ? `${string.substring(0, maxLength)}…` : string;

  return (
    <div className="">
      <Link href={`/car/${product?.slug?.current}`}>
        <article className="group hasShadow bg-brand rounded-2xl overflow-hidden border border-accent">
          <div className="">
            <SanityImage
              src={product?.featuredImage}
              alt={product?.name}
              width={600}
              height={400}
              className="transition duration-700 ease-in-out group-hover:scale-105 xl:h-80 md:h-60 object-cover object-right"
            />
          </div>

          <div className="md:p-4 p-3 xl:p-5">
            <a href="#">
              <h2 className="md:text-md xl:text-xl text-lg pb-1 font-semibold text-lightShade leading-6 font-primary">
                {product.name && truncateString(product.name, 18)}
              </h2>
            </a>

            <span className="leading-6 font-primary font-semibold text-lg text-primary">
              Rs. {product.basePrice}
            </span>
            <span className="font-secondary font-thin text-sm text-primary">
              / Base price
            </span>
          </div>
        </article>
      </Link>
    </div>
  );
}

export default ProductCard;
