import { Field, Form, Formik } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import Button from '../atoms/Button';
import Description from '../atoms/Description';
import Subtitle from '../atoms/Subtitle';

const options = [
  {
    id: 1,
    value: 'instagram',
    label: 'Instagram',
  },
  {
    id: 2,
    value: 'facebook',
    label: 'Facebook',
  },
  {
    id: 3,
    value: 'youtube',
    label: 'Youtube',
  },
  {
    id: 4,
    value: 'referByFriend',
    label: 'Refer By Friend',
  },
  {
    id: 5,
    value: 'website',
    label: 'Website',
  },
  {
    id: 6,
    value: 'other',
    label: 'Other',
  },
];

const SignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  email: Yup.string().email('Invalid email').required('Email is Required'),
  referenceFrom: Yup.string().required('Please select a option!'),
  telephone: Yup.string()
    .required('Phone number is required!')
    .matches(
      /^(?:(?:\+|0{0,2})91(\s*[-]\s*)?|[0]?)?[6789]\d{9}$/,
      'Please enter a valid phone number',
    ),
});

function ContactUs({ loading, onSubmit }) {
  return (
    <div className="py-28 bg-black px-6">
      <div className="container mx-auto shadow-2xl rounded-3xl border border-accent  ">
        <div className="md:flex rounded-3xl overflow-hidden">
          <div className="md:w-6/12 py-6 bg-brand ">
            <div className="md:p-14 p-4 md:ml-6">
              <Subtitle hasTextWhite>Get in Touch</Subtitle>
              <div className="py-4 ">
                <Description fontSecondary>
                  Get in touch with us today - Fill out our contact form and
                  we&apos;ll get back to you soon!
                </Description>
              </div>
              <Formik
                initialValues={{
                  fullName: '',
                  email: '',
                  telephone: '',
                  referenceFrom: '',
                }}
                validationSchema={SignupSchema}
                onSubmit={(values, actions) => {
                  onSubmit(values).then(() => {
                    actions.setSubmitting(false);
                    actions.resetForm({
                      fullName: '',
                      email: '',
                      telephone: '',
                      referenceFrom: '',
                    });
                  });
                }}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form className="space-y-4">
                    <Field
                      className="border-2 border-accent  bg-transparent w-full py-2 pl-2"
                      name="fullName"
                      placeholder="Name"
                      type="text"
                    />
                    {errors.fullName && touched.fullName ? (
                      <div className="text-red-400 italic text-sm">
                        {errors.fullName}
                      </div>
                    ) : null}
                    <Field
                      className="border-2 border-accent  bg-transparent w-full py-2 pl-2"
                      name="email"
                      type="email"
                      placeholder="Email"
                    />
                    {errors.email && touched.email ? (
                      <div className="text-red-400 italic text-sm">
                        {errors.email}
                      </div>
                    ) : null}

                    <Field
                      className="border-2 border-accent  bg-transparent w-full py-2 pl-2"
                      name="telephone"
                      type="tel"
                      placeholder="Phone Number"
                    />
                    {errors.telephone && touched.telephone ? (
                      <div className="text-red-400 italic text-sm">
                        {errors.telephone}
                      </div>
                    ) : null}

                    {/* <Field
                      as="select"
                      className="border-2  bg-transparent border-accent w-full py-2 pl-2"
                      name="referenceFrom"
                    >
                      <option value="">How did you find us?</option>
                      {options?.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item?.label}
                        </option>
                      ))}
                    </Field> */}
                    {errors.referenceFrom && touched.referenceFrom ? (
                      <div className="text-red-400 italic text-sm">
                        {errors.referenceFrom}
                      </div>
                    ) : null}

                    <Button
                      isFullWidth
                      isTransparent
                      type="submit"
                      disabled={isSubmitting || loading}
                    >
                      {isSubmitting || loading ? 'Loading...' : 'SEND'}
                    </Button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
          <div className="md:w-6/12 md:bg-brand bg-primary ">
            <div className="h-full to-left-bg-gradient flex  items-center justify-center lg:p-16 md:p-12 p-10">
              <iframe
                className="min-h-[260px] pt-2 "
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.372982538009!2d75.57323317507698!3d31.348685174293077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a594d22b88d%3A0x73a5f79cd6a9cdde!2sJagdambay%20Pipe%20Fitting%20Industries!5e0!3m2!1sen!2sin!4v1774022328470!5m2!1sen!2sin"
                width="90%"
                height="100%"
                title="location"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ContactUs;
