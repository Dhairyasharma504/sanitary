import React from 'react';
import { useRouter } from 'next/router';
import BookingForm from '../global/form/BookingForm';

function Booking() {
  const router = useRouter();
  return (
    <div className="max-w-[1100px] z-40 mx-auto px-4 md:-mt-40 -mt-10  pb-20 md:pb-28">
      <div className="bg-white border-2 rounded-3xl border-brand p-8">
        <div className="text-center pb-6">
          <h1 className="text-brand font-semibold font-secondary text-2xl">
            Book Cars Here
          </h1>
        </div>
        <BookingForm
          onSubmit={(values) =>
            router.push(
              `/cars?occasion=${values.occasion}&from=${values.from}&to=${values.to}`,
            )
          }
        />
      </div>
    </div>
  );
}

export default Booking;
