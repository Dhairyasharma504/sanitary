import { Field, Form, Formik } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import Button from '../../atoms/Button';
import Title from '../../atoms/Title';

const occasions = [
  {
    id: 1,
    value: 'point to point',
    label: 'Point to point',
  },
  {
    id: 2,
    value: 'round trip',
    label: 'Round Trip',
  },
  {
    id: 3,
    value: 'airport pickup',
    label: 'Airport Pickup',
  },
  {
    id: 4,
    value: 'wedding',
    label: 'Wedding',
  },
  {
    id: 5,
    value: 'party',
    label: 'Party',
  },
  {
    id: 6,
    value: 'hotel',
    label: 'Hotel',
  },
  {
    id: 7,
    value: 'video shoot',
    label: 'Video Shoot',
  },
];

const SignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Full name is Required'),
  email: Yup.string().email('Invalid email').required('Email is Required'),
  telephone: Yup.string()
    .required('Phone number is required!')
    .matches(
      /^(?:(?:\+|0{0,2})91(\s*[-]\s*)?|[0]?)?[6789]\d{9}$/,
      'Please enter a valid phone number',
    ),
  occasion: Yup.string().required('Please select a option!'),
  address: Yup.string().required('Address is Required'),
  pickupDateTime: Yup.string().required('Required'),
  destinationLocation: Yup.string().required('Required'),
  pickupLocation: Yup.string().required('Required'),
});

function ReservationForm({ onSubmit, loading }) {
  return (
    <Formik
      initialValues={{
        fullName: '',
        email: '',
        telephone: '',
        occasion: '',
        pickupLocation: '',
        destinationLocation: '',
        pickupDateTime: '',
        bookingType: 'single',
        address: '',
        message: '',
      }}
      validationSchema={SignupSchema}
      onSubmit={(values, actions) => {
        onSubmit(values).then(() => {
          actions.setSubmitting(false);
          actions.resetForm({
            fullName: '',
            email: '',
            telephone: '',
            occasion: '',
            pickupLocation: '',
            destinationLocation: '',
            pickupDateTime: '',
            bookingType: 'single',
            address: '',
            message: '',
          });
        });
      }}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form className="space-y-4 md:p-4">
          <Field
            as="select"
            name="occasion"
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
          >
            <option value="">Select Occasion</option>
            {occasions?.map((item) => (
              <option key={item.value} value={item.value}>
                {item?.label}
              </option>
            ))}
          </Field>
          {errors.occasion && touched.occasion ? (
            <div className="text-red-400  text-sm">{errors.occasion}</div>
          ) : null}
          <Field
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            name="pickupLocation"
            placeholder="Pickup Location"
          />
          {errors.pickupLocation && touched.pickupLocation ? (
            <div className="text-red-400 italic text-sm">
              {errors.pickupLocation}
            </div>
          ) : null}
          <Field
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            name="destinationLocation"
            placeholder="Destination Location"
          />
          {errors.destinationLocation && touched.destinationLocation ? (
            <div className="text-red-400 italic text-sm">
              {errors.destinationLocation}
            </div>
          ) : null}
          <div className="space-y-4">
            <Title smallText>Booking Dates</Title>
            <div className="inline-flex space-x-12 md:space-x-20">
              <div className="space-x-2 flex items-center">
                <Field
                  type="radio"
                  name="bookingType"
                  value="single"
                  className="h-5 w-5"
                />
                <label htmlFor="bookingType">Single</label>
              </div>
              <div className="space-x-2  flex items-center">
                <Field
                  type="radio"
                  name="bookingType"
                  value="multiple"
                  className="h-5 w-5"
                />
                <label htmlFor="bookingType">Multi Dates</label>
              </div>
            </div>
            <Field
              className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
              name="pickupDateTime"
              type="datetime-local"
              placeholder="Pickup Date & Time"
            />
            {errors.pickupDateTime && touched.pickupDateTime ? (
              <div className="text-red-400 italic text-sm">
                {errors.pickupDateTime}
              </div>
            ) : null}
          </div>
          <Field
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            name="fullName"
            placeholder="Name"
          />
          {errors.fullName && touched.fullName ? (
            <div className="text-red-400 italic text-sm">{errors.fullName}</div>
          ) : null}
          <Field
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            name="email"
            type="email"
            placeholder="Email"
          />
          {errors.email && touched.email ? (
            <div className="text-red-400 italic text-sm">{errors.email}</div>
          ) : null}

          <Field
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            name="telephone"
            type="tel"
            placeholder="Phone Number"
          />
          {errors.telephone && touched.telephone ? (
            <div className="text-red-400 italic text-sm">
              {errors.telephone}
            </div>
          ) : null}

          <Field
            as="textarea"
            rows="4"
            name="address"
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 focus:outline-none focus:ring-0"
            placeholder="Address Required"
          />
          {errors.address && touched.address ? (
            <div className="text-red-400 italic text-sm">{errors.address}</div>
          ) : null}
          {/* <Field
            className="border-2 w-full py-2 pl-2"
            placeholder="Promo Code"
            name="promo code"
          /> */}

          <Field
            as="textarea"
            name="message"
            rows="4"
            className="border-2 !border-gray-300 focus:!border-brand w-full py-2 pl-2 outline-none focus:ring-0"
            placeholder="Special Instruction"
          />

          <Button isFullWidth type="submit" disabled={isSubmitting || loading}>
            {isSubmitting || loading ? 'Loading...' : 'BOOK NOW'}
          </Button>
        </Form>
      )}
    </Formik>
  );
}

export default ReservationForm;
