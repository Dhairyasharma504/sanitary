import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

import { useRouter } from 'next/router';
import { AiOutlineClose } from 'react-icons/ai';
import { GiHamburgerMenu } from 'react-icons/gi';
import Button from '../atoms/Button';
import config from '../../utils/config';

const navbarMenu = [
  { navItem: 'Home', navLink: '/' },
  { navItem: 'About', navLink: '/about' },
  { navItem: 'Gallery', navLink: '/gallery' },
  { navItem: 'Blog', navLink: '/blog' },
];

function Navbar() {
  const router = useRouter();
  const [active, setActive] = useState(false);

  const [fix, setFix] = useState(false);

  function setFixed() {
    if (window.scrollY >= 20) {
      setFix(true);
    } else {
      setFix(false);
    }
  }
  window.addEventListener('scroll', setFixed);
  return (
    <div
      className={`${
        fix
          ? 'fixed  bg-black/95 text-lightShade shadow-xl duration-500 py-2 border-b-2 border-transparent'
          : 'bg-lightShade text-brand border-b md:py-3 py-0 border-brand '
      }   md:top-0 z-50  w-full `}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex-1">
          <Link href="/">
            <Image
              src="/logo.png"
              alt={config?.siteName}
              width={100}
              height={100}
              className="md:h-16 h-10 object-contain"
            />
          </Link>
        </div>
        <div className="hidden md:flex items-center space-x-2">
          {navbarMenu.map((item) => (
            <Link href={item.navLink} key={item.navLink}>
              <span
                className={`before:transition-all before:duration-300 before:ease-out before:delay-0 relative  capitalize text-lg  mx-4 font-secondary  before:absolute before:-bottom-1 before:h-[2px] hover:border-0 before:w-full  before:bg-yellow-500  ${
                  router?.pathname === item.navLink
                    ? ''
                    : 'before:scale-x-0 hover:before:scale-x-100'
                }`}
                aria-current="page"
              >
                {item.navItem}
              </span>
            </Link>
          ))}
          <div className="pl-6">
            {' '}
            <Link href="/contact">
              <Button>Contact Us</Button>
            </Link>
          </div>
        </div>{' '}
        <div>
          <button
            onClick={() => setActive(!active)}
            type="button"
            className="md:hidden block"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {active ? (
              <AiOutlineClose
                className={`h-6 w-6 md:w-24 ${
                  fix ? 'text-white' : 'text-brand'
                } `}
                aria-hidden="true"
              />
            ) : (
              <GiHamburgerMenu
                className={`h-6
                 w-8 md:w-24 ${fix ? 'text-white' : 'text-brand'} `}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
      <div>
        <div className="container mx-auto">
          {active && (
            <div className="md:hidden flex flex-col space-y-4 text-center h-full w-full z-40 duration-500 border-b border-transparent bg-brand/80 py-6">
              {navbarMenu.map((item) => (
                <Link href={item.navLink} key={item.navLink}>
                  <span
                    className="relative font-medium text-lightShade capitalize before:absolute before:-bottom-1 before:h-0.5 before:w-full before:origin-left before:scale-x-0 before:bg-yellow-500 before:transition hover:before:scale-100"
                    aria-current="page"
                  >
                    {item.navItem}
                  </span>
                </Link>
              ))}
              <div className="">
                {' '}
                <Link href="/contact">
                  <Button>Contact Us</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default Navbar;
