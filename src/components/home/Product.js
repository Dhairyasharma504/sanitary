import Link from 'next/link';
import React from 'react';
import Description from '../atoms/Description';
import Subtitle from '../atoms/Subtitle';
import ProductCard from '../elements/ProductCard';
import ArrowButton from '../atoms/ArrowButton';

function Product({ hideButton, products = [] }) {
  return (
    <div className="">
      <div className="container mx-auto px-4 pb-14 md:pb-20">
        <div className="text-center md:space-y-3 space-y-2 ">
          <Subtitle textBrand>Luxury wedding cars</Subtitle>
          <Description fontSecondary fontWeight>
            Bentley Jaguar Range Rover G Wagon BMW Rolls Royce Wedding Cars
            Punjab
          </Description>
        </div>
        <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 px-4 pt-7 md:pt-10 md:gap-5 gap-4 xl:gap-8">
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
