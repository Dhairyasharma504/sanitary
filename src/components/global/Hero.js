import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { TfiHome } from 'react-icons/tfi';
import HeroWrapper from './HeroWrapper';

function Hero({ pageName, bgImage }) {
  const router = useRouter();
  return (
    <HeroWrapper bgImage={bgImage} isSmall>
      <div className="bg-black/50 md:h-[70vh] h-[40vh] ">
        <div className="h-full flex justify-center items-center">
          <p className="text-lightShade  flex  justify-center items-center">
            <Link href="/" className="flex hover:text-yellow-500">
              <span className="mr-1">
                <TfiHome className="w-6 h-5 stroke-1" />
              </span>
              <span className="font-extrabold text-base font-secondary">
                {' '}
                Home &gt;
              </span>
            </Link>
            <span className="ml-1 capitalize font-extrabold text-base font-secondary">
              {pageName || router?.asPath?.replace('/', '')}
            </span>
          </p>
        </div>
      </div>
    </HeroWrapper>
  );
}

export default Hero;
