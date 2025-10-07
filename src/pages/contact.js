import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import Swal from 'sweetalert2';
import groq from 'groq';
import ContactDetails from '../components/contact/ContactDetails';
import ContactUs from '../components/contact/ContactUs';
import Seo from '../components/global/Seo';
import useAxios from '../hooks/useAxios';
import client, { siteSettingQuery } from '../utils/client';

const Layout = dynamic(() => import('../components/global/Layout'), {
  ssr: false,
});
function Contact({ siteSettings = {}, seoData = {} }) {
  const {
    loading,
    error,
    execute: executeCreateContact,
  } = useAxios({
    method: 'post',
    url: '/contact',
  });

  useEffect(() => {
    if (error) {
      Swal.fire(
        'Something went wrong',
        error.error || 'Please try again',
        'error',
      );
    }
  }, [error]);

  const handleSubmit = async (values) => {
    await executeCreateContact(values);
    Swal.fire({
      title: 'Success!',
      text: 'Your details submit successfully. We will contact you soon.',
      icon: 'success',
    });
  };

  return (
    <Layout heroBgImage="/images/contactPageImage.webp" data={siteSettings}>
      <Seo {...seoData} />
      <ContactDetails data={siteSettings?.address} />
      <ContactUs loading={loading} onSubmit={handleSubmit} />
    </Layout>
  );
}

export async function getStaticProps() {
  const siteSettings = await siteSettingQuery();
  const seoData = await client.fetch(groq`
  *[_type == "seo" && slug.current == "contact"][0] {...}
  `);
  return {
    props: {
      siteSettings,
      seoData,
    },
  };
}

export default Contact;
