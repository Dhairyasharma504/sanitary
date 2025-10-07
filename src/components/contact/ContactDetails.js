import React from 'react';
import { AiOutlineMail } from 'react-icons/ai';
import { BsTelephone } from 'react-icons/bs';
import { IoLocationOutline } from 'react-icons/io5';
import config from '../../utils/config';

function ContactDetails({ data }) {
  return (
    <div className="grid md:grid-cols-3 gap-6  grid-cols-1 md:py-16 md:mb-7 mb-16 container px-5 mx-auto">
      <div className=" flex w-full ">
        <div className=" flex w-full md:justify-center ">
          <div className="bg-gray-100  mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
            <IoLocationOutline className=" h-8 w-8 text-brand" />
          </div>
          <div className="w-auto">
            <h4 className="text-brand mb-1 text-xl font-bold">Address</h4>
            <p className="text-primary text-base hover:text-yellow-500 duration-700">
              {data?.addressLine1 || config.address}
            </p>
          </div>
        </div>
      </div>
      <div className=" flex w-full ">
        <div className=" flex w-full md:justify-center">
          <div className="bg-gray-100  mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
            <BsTelephone className=" h-7 w-8 text-brand" />
          </div>
          <div className="w-auto">
            <h4 className="text-brand mb-1 text-xl font-bold">Phone Number</h4>
            <a
              href={`tel:${data?.telephone || config.telephone}`}
              className="text-primary text-base hover:text-yellow-500 duration-700"
            >
              {data?.telephone || config.telephone}
            </a>
          </div>
        </div>
      </div>
      <div className=" flex w-full ">
        <div className=" flex w-full md:justify-center">
          <div className="bg-gray-100  mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
            <AiOutlineMail className="h-8 w-8 text-brand" />
          </div>
          <div className="w-auto">
            <h4 className="text-brand mb-1 text-xl font-bold">Email</h4>
            <a
              href={`mailto:${data?.email || config.email}`}
              className="text-primary text-base hover:text-yellow-500 duration-700"
            >
              {data?.email || config.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactDetails;
