import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Swal from 'sweetalert2';
import groq from 'groq';
import { useRouter } from 'next/router';
import BookNow from '../components/CreateBooking/BookNow';
import Seo from '../components/global/Seo';
import client, { siteSettingQuery } from '../utils/client';
import useAxios from '../hooks/useAxios';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});

function CreateBooking({ siteSettings = {}, car = {}, seoData }) {
  const router = useRouter();

  const {
    loading,
    error,
    execute: executeCreateBooking,
  } = useAxios({
    method: 'post',
    url: '/create-booking',
  });
  const handleSubmit = async (formData) => {
    const booking = {
      customer: {
        email: formData.email,
        fullName: formData.fullName,
        telephone: formData.telephone,
        address: formData.address,
      },
      car: {
        name: car.name,
        _id: car._id,
        basePrice: car.basePrice,
      },
      occasion: formData.occasion,
      pickupLocation: formData.pickupLocation,
      dropLocation: formData.destinationLocation,
      bookingType: formData.bookingType,
      pickupDateTime: formData.pickupDateTime,
      note: formData.message,
    };
    // console.log('order', booking);
    await executeCreateBooking(booking);
    Swal.fire({
      title: 'Success!',
      text: 'Your booking is created successfully. We will contact you soon.',
      icon: 'success',
    });

    setTimeout(() => {
      router.push('/cars');
    }, 2500);
  };

  useEffect(() => {
    if (error) {
      Swal.fire(
        'Something went wrong',
        error.error || 'Please try again',
        'error',
      );
    }
  }, [error]);

  return (
    <Layout hideHero data={siteSettings}>
      <Seo {...seoData} />
      <BookNow car={car} loading={loading} onSubmit={handleSubmit} />
    </Layout>
  );
}

export async function getServerSideProps({ query }) {
  // console.log('query', query);
  const siteSettings = await siteSettingQuery();
  const slug = query?.car || '';
  const car = await client.fetch(
    `*[_type == "car" && slug.current == $slug][0]`,
    { slug },
  );
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "create-booking"][0] {...}
  `);

  return {
    // revalidate: 1000,
    props: {
      siteSettings,
      car,
      seoData,
    },
  };
}

export default CreateBooking;
