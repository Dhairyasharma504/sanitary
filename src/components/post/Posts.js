import React, { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import styled from 'styled-components';

import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';
import BorderLine from '../atoms/BorderLine';
import Subtitle from '../atoms/Subtitle';
import Title from '../atoms/Title';
import PostItem from './PostItem';

const Wrapper = styled.div`
  .slick-slide {
    padding: 0 10px;
  }
`;

function Posts({ blogs }) {
  const sliderRef = useRef();
  const goNext = () => {
    sliderRef?.current?.slickNext();
  };
  const goPrev = () => {
    sliderRef?.current?.slickPrev();
  };

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 769,
        settings: {
          arrows: false,
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: false,
        },
      },
    ],
  };
  return (
    <div className="container mx-auto space-y-6 md:space-y-8  px-4 py-20 md:py-20 bg-brand ">
      <div className="grid grid-cols-1 md:grid-cols-2 md:text-left gap-y-4 text-center xl:px-6 px-3 md:px-5 pb-4">
        <div className="text-left space-y-2 md:space-y-2 xl:space-y-3">
          <div className="flex items-center md:justify-start">
            <Title textLight fontSecondary>
              Latest Blogs
            </Title>
            <BorderLine className="ml-2" />
          </div>
          <Subtitle hasTextWhite>Articles You May Read</Subtitle>
        </div>
        <div className="hidden md:flex justify-end gap-2 md:gap-4 items-end">
          <button
            className="group border border-accent md:p-3.5 p-2  transition-colors  bg-brand hover:bg-primary duration-300 ease-in-out rounded-full"
            onClick={goPrev}
            type="button"
            aria-label="Left Arrow"
          >
            <AiOutlineLeft className="text-accent group-hover:text-brand md:h-4 md:w-4 xl:h-6 xl:w-6" />
          </button>
          <button
            className="group border border-accent md:p-3.5 p-2 transition-colors duration-300 ease-in-out  rounded-full bg-brand hover:bg-primary"
            onClick={goNext}
            type="button"
            aria-label="Right Arrow"
          >
            <AiOutlineRight className="text-accent group-hover:text-brand md:h-4 md:w-4 xl:h-6 xl:w-6" />
          </button>
        </div>
      </div>
      <Wrapper>
        <Slider {...settings} ref={sliderRef}>
          {blogs.map((post) => (
            <PostItem post={post} key={post._id} />
          ))}
        </Slider>
      </Wrapper>
      <div className="md:hidden flex justify-center gap-2 md:gap-4 items-end">
        <button
          className="group border border-accent md:p-3.5 p-2  transition-all duration-300 delay-150 bg-brand hover:bg-primary rounded-full"
          onClick={goPrev}
          type="button"
          aria-label="Left Slider Arrow"
        >
          <AiOutlineLeft className=" text-accent   group-hover:text-brand h-3 w-3" />
        </button>
        <button
          className="group border border-accent md:p-3.5 p-2 transition-all duration-300 delay-150 bg-brand hover:bg-primary rounded-full"
          onClick={goNext}
          type="button"
          aria-label="Right Slider Arrow"
        >
          <AiOutlineRight className="text-accent  group-hover:text-brand h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

export default Posts;
