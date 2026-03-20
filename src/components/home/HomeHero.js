import React from 'react';
import Slider from 'react-slick';
import AOS from 'aos';

AOS?.init();
AOS?.refresh();

function SimpleSlider() {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
  };
  return (
    <div className="bg-brand overflow-hidden">
      <div className="z-10 bg-black/50 absolute overflow-hidden  aspect-video w-full" />
      <div
        data-aos="fade-down"
        data-aos-duration="1000"
        data-aos-delay="800"
        className="aspect-video text-center  w-full flex flex-col justify-center   absolute z-30"
      >
        <div className="lg:text-8xl md:text-6xl text-3xl z-50 font-extrabold text-white  capitalize font-primary">
          Knowledge Planet
        </div>
        <div className="text-center relative">
          <h4 className="md:text-xl text-sm font-bold  font-secondary  text-white md:p-4 p-2   ">
            Quality learning for every children
          </h4>
        </div>
      </div>

      <Slider className="" {...settings}>
        <div className="bg-black  bg-[url(https://webaashi.com/TF/html/aashi-faucets/assets/img/slider/3.jpg)] bg-center bg-no-repeat bg-cover aspect-video  " />
        <div className="bg-red-700 bg-[url(https://webaashi.com/TF/html/aashi-faucets/assets/img/slider/1.jpg)] bg-center bg-no-repeat bg-cover aspect-video  " />
        <div className="bg-black-800 bg-[url(https://webaashi.com/TF/html/aashi-faucets/assets/img/slider/2.jpg)] bg-center bg-no-repeat bg-cover aspect-video  " />
      </Slider>
    </div>
  );
}

export default SimpleSlider;
