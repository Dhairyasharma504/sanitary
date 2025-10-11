import Link from 'next/link';
import React from 'react';
import Description from '../atoms/Description';
import Subtitle from '../atoms/Subtitle';
import ProductCard from '../elements/ProductCard';
import ArrowButton from '../atoms/ArrowButton';

function Product({ hideButton, products = [] }) {
  return (
    <div className=" bg-black">
      <div className="container mx-auto py-10 px-4 pb-14 md:pb-20">
        <div className="mx-auto items-center text-center md:space-y-3 space-y-2 py-10">
          <Subtitle hasTextWhite textBrand>
            Our Most selling items
          </Subtitle>
          <Description fontSecondary textLight fontWeight>
            "Small space? Big style. Our space-saving sinks fit anywhere with
            flair."
          </Description>
        </div>
        <div className="grid xl:grid-cols-4 md:grid-cols-3 grid-cols-1 px-4 pt-7 md:pt-10 md:gap-5 gap-4 xl:gap-8">
          {products?.map((product) => (
            <ProductCard product={product} key={product?._id} />
          ))}
        </div>
        <div className="md:pt-8 pt-10">
          {!hideButton && (
            <Link href="/cars">
              <div className="text-center">
                <ArrowButton>Explore More</ArrowButton>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;
