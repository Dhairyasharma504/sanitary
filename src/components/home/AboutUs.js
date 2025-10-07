import React from 'react';
import AOS from 'aos';
import Title from '../atoms/Title';
import Description from '../atoms/Description';
import BorderLine from '../atoms/BorderLine';
import Subtitle from '../atoms/Subtitle';
import SanityImage from '../global/SanityImage';

AOS.init();

function AboutUs({ data }) {
  return (
    <div>
      <section>
        <div className="mx-auto container px-4 pb-20 md:pb-28">
          <div className="grid grid-cols-1 lg:min-h-[auto] lg:grid-cols-2">
            <div className="relative z-10 lg:py-16">
              <div className="h-64 md:h-auto">
                <SanityImage
                  className=" h-full w-full object-cover"
                  alt={data.title}
                  src={data.images}
                  width={1200}
                  height={800}
                />
              </div>
            </div>

            <div className="relative flex items-center bg-secondary">
              <span className="hidden lg:absolute lg:inset-y-0 lg:-left-16 lg:block lg:w-16 lg:bg-secondary" />

              <div className="max-w-2xl md:px-8 px-6  py-8 mx-auto  md:space-y-3 space-y-2 ">
                <div className="flex items-center">
                  <Title fontSecondary>{data.title}</Title>
                  <BorderLine className=" ml-2" />
                </div>
                <Subtitle as="h1" textBrand>
                  {data.subTitle}
                </Subtitle>
                <div className="md:py-0 py-3">
                  <Description fontSecondary>{data.description}</Description>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
