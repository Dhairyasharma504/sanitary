import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { TfiTwitterAlt, TfiYoutube } from 'react-icons/tfi';
import { AiFillInstagram } from 'react-icons/ai';
import { BsFacebook } from 'react-icons/bs';
import dayjs from 'dayjs';
import config from '../../utils/config';
import Description from '../atoms/Description';
import Title from '../atoms/Title';

const about = [
  { id: '1.1', label: 'Home', link: '/' },
  { id: '1', label: 'about Us', link: '/about' },
  { id: '2', label: 'blogs', link: '/blog' },
  { id: '5', label: 'Gallery', link: '/gallery' },
];

function Footer({ data }) {
  //   console.log('telephone', data);
  const support = [
    { id: '1', label: 'Contact Us', link: '/contact' },
    {
      id: '2',
      label: `✉️  ${data?.email || config.email}`,
      link: `mailto:${data?.email || config.email}`,
    },
    {
      id: '5',
      label: `📞  ${data?.telephone || config.telephone}`,
      link: `tel:${data?.telephone || config.telephone}`,
    },
  ];

  return (
    <div className="bg-red-700 bg-[url(https://www.astralbathware.com/wp-content/uploads/2023/08/homeSlide_1-e1662372187232-1.jpg)] bg-center bg-no-repeat bg-cover">
      <div className="py-10 bg-black/60">
        <div className=" container px-4 mx-auto ">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-14 text-lightShade">
            <div className="max-w-lg space-y-5">
              <div className="flex md:justify-start justify-center">
                <Link href="/">
                  <Image
                    className="items-center"
                    src="/logo.png"
                    alt={config?.siteName}
                    width={100}
                    height={100}
                  />
                </Link>
              </div>
              <div className="md:text-left text-center">
                <Description fontSecondary textLight>
                  That wonderful feeling — you start the engine and your
                  adventure begins… Whether you’re cruising in an economy, SUV,
                  luxury vehicle, or minivan, there’s nothing holding you back
                  from finding the perfect car for your needs.
                </Description>
              </div>

              <div className="flex md:justify-start justify-center">
                <div className="flex justify-center space-x-4">
                  <a
                    rel="noopener noreferrer"
                    href={data?.instagram || config?.instagram}
                    title="Instagram"
                    target="_blank"
                    className="flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-lightShade text-brand hover:opacity-80"
                  >
                    <AiFillInstagram className="h-4 w-4" />
                  </a>
                  <a
                    rel="noopener noreferrer"
                    href={data?.twitter || config?.twitter}
                    title="whatsapp"
                    target="_blank"
                    className="flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-lightShade text-brand hover:opacity-80"
                  >
                    <TfiTwitterAlt className="h-4 w-4" />
                  </a>
                  <a
                    rel="noopener noreferrer"
                    href={data?.facebook || config?.facebook}
                    title="Facebook"
                    target="_blank"
                    className="flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-lightShade text-brand hover:opacity-80"
                  >
                    <BsFacebook className="w-4 h-4" />
                  </a>
                  <a
                    rel="noopener noreferrer"
                    href={data?.youtube || config?.youtube}
                    title="youtube"
                    target="_blank"
                    className="flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-lightShade text-brand hover:opacity-80"
                  >
                    <TfiYoutube className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5 md:mt-12">
              <div className="space-y-3">
                <Title textLight>Get to know us</Title>
                <ul className="space-y-2 capitalize">
                  {about.map((item) => (
                    <li key={item.id} className="  ">
                      <Link href={item.link}>
                        <p className="hover:translate-x-1 duration-200 ease-in-out hover:opacity-60 hover:cursor-pointer text-sm md:text-base">
                          {item.label}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className=" text-left space-y-3">
                <Title textLight capitalize>
                  Support
                </Title>
                <ul className=" space-y-2">
                  {support.map((item) => (
                    <li key={item.id} className=" ">
                      <Link href={item.link}>
                        <p className="hover:translate-x-1 duration-200 ease-in-out hover:opacity-60 hover:cursor-pointer text-sm md:text-base">
                          {item.label}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </divarray.forEach(element => {
            
          });
          <div className="mt-8 border-t bo text-lightShade pt-8  text-center ">
            <div className="sm:flex sm:justify-between text-center">
              <p className="text-xs  text-lightShade  mx-auto">
                &copy; {dayjs().format('YYYY')}. Company Name. All rights
                reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
