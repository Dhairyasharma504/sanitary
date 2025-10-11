import React, { useRef } from 'react';

import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import Subtitle from '../atoms/Subtitle';
import SanityImage from '../global/SanityImage';

function Brands({ brands }) {
  const sliderRef = useRef();
  const goNext = () => {
    sliderRef?.current?.slickNext();
  };
  const goPrev = () => {
    sliderRef?.current?.slickPrev();
  };
  // const beforeChange = (prev, next) => {
  //   // setNumber(Math.floor(next));
  // };
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrow: false,
    pauseOnHover: true,
    cssEase: 'linear',
    // beforeChange,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          dots: false,
        },
      },
    ],
  };
  // console.log('brands', brands);
  return (
    <div className="container bg-brand mx-auto px-4 md:px-16 xl:px-20 py-11 md:py-20 md:pb-20 pb-10">
      <div className="text-center space-y-4 md:space-y-6">
        <Subtitle hasTextWhite>Our Brands</Subtitle>
        <div className="md:p-9 xl:p-12 py-7 md:px-4 px-2 relative">
          <Slider {...settings} ref={sliderRef} className="py-4">
            {brands?.map((item) => (
              <div className="mx-auto" key={item?._key}>
                <div className="mx-auto flex items-center relative  h-32 w-32">
                  <SanityImage
                    src={item.image}
                    alt={item.caption}
                    objectFit="contain"
                    layout="fill"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
          <div className="group md:mx-0 absolute  flex  left-0 top-0 bottom-0">
            <button onClick={goPrev} type="button" aria-label="Left Arrow">
              <AiOutlineLeft className="text-accent h-6 w-6 md:h-9 md:w-9 hover:text-primary" />
            </button>
          </div>
          <div className="group md:mx-0 absolute right-0 top-0 bottom-0  flex">
            <button onClick={goNext} type="button" aria-label="Right Arrow">
              <AiOutlineRight className="text-accent h-6 w-6 md:h-9 md:w-9 hover:text-primary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Brands;
