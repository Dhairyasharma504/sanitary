import React from 'react';

function HeroWrapper({ bgImage, isSmall, children }) {
  return (
    <div className="">
      <div
        style={{
          backgroundImage: `url(${
            bgImage || '/images/vintage-car-rental3.jpg'
          })`,
        }}
        className={`w-full ${
          isSmall ? 'md:h-[55vh] h-[40vh]' : ' '
        }  bg-center bg-no-repeat bg-cover md:h-[70vh]`}
      >
        <div className="">{children}</div>
      </div>
    </div>
  );
}

export default HeroWrapper;
