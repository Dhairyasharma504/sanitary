import React from 'react';
// import Image from 'next/image';
import ReservationForm from '../global/form/ReservationForm';
import Subtitle from '../atoms/Subtitle';
import SanityImage from '../global/SanityImage';

function BookNow({ car, loading, onSubmit }) {
  const priceDetails = [
    { id: 1, label: 'Total days price', value: `${car?.basePrice || '0'}` },
    { id: 2, label: 'Extra Kms', value: '0 (0kms)' },
    { id: 3, label: 'Adv. Booking Discount', value: '0' },
    { id: 4, label: 'GST', value: ' 0' },
  ];
  if (!car) return null;
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 xl:gap-11 md:gap-8 gap-6">
        <div className="md:col-span-2">
          <div className="space-y-6">
            <div className="text-center ">
              <Subtitle hasTextBold>{car?.name}</Subtitle>
            </div>
            <ReservationForm onSubmit={onSubmit} loading={loading} />
          </div>
        </div>
        <div>
          <div className="flex flex-col">
            {car.featuredImage && (
              <SanityImage
                alt={car?.name}
                src={car.featuredImage}
                width={600}
                height={400}
                className="transition duration-700 ease-in-out group-hover:scale-105"
              />
            )}
            <h2 className="text-2xl mt-3 font-semibold">Booking Details</h2>
            <ul className="flex flex-col pt-4 ">
              {priceDetails.map((item) => (
                <div key={item.id} className="odd:bg-gray-100 even:bg-gray-200">
                  <li className="flex items-start justify-between p-4">
                    <h3 className="text-lg text-black">{item.label}:</h3>
                    <div className="text-right">
                      <span className="text-lg text-black">
                        Rs.{item.value}
                      </span>
                    </div>
                  </li>
                </div>
              ))}
            </ul>
            <div>
              <div className="flex justify-between bg-gray-100 p-4">
                <span className="font-bold text-xl text-black">Total</span>
                <span className="text-xl text-black">
                  Rs. {car?.basePrice || '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookNow;
