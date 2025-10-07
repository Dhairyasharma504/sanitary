import { Field, withFormik } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import styled from 'styled-components';
import InputGroup from '../../elements/InputGroup';

import ArrowButton from '../../atoms/ArrowButton';

const Wrapper = styled.div`
  input[type='datetime-local' i] {
    color: #97a4b1;
  }
`;

const options = [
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

const formId = 'BookingForm';

function BookingForm({
  values,
  touched,
  errors,
  handleSubmit,
  handleChange,
  handleBlur,
}) {
  return (
    <Wrapper>
      <form
        className="items-center w-full flex md:flex-nowrap flex-wrap lg:gap-16 md:gap-10 gap-4 md:justify-around justify-between md:px-12"
        onSubmit={handleSubmit}
        id={formId}
      >
        <div className="lg:w-3/12 md:w-1/2 w-full">
          <label
            className="block text-brand font-normal text-base capitalize"
            htmlFor="Name"
          >
            occasion
          </label>
          <Field
            as="select"
            name="occasion"
            className="placeholder-primary w-full text-xs border-b border-b-primary focus:outline-none focus:border-b-brand"
          >
            <option value="">Select Occasion</option>

            {options?.map((item) => (
              <option key={item.value} value={item.value}>
                {item?.label}
              </option>
            ))}
          </Field>
          {errors.occasion && touched.occasion ? (
            <div className="text-red-400  text-sm">{errors.occasion}</div>
          ) : null}
        </div>
        <div className="lg:w-3/12 md:w-1/2 w-full">
          <InputGroup
            label="from"
            placeholder="E.g Jalandhar"
            type="text"
            name="from"
            value={values.from}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.from && touched.from ? errors.from : undefined}
          />
        </div>
        <div className="lg:w-3/12 md:w-1/2 w-full">
          <InputGroup
            label="to"
            placeholder="E.g Amritsar"
            type="text"
            name="to"
            value={values.to}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.to && touched.to ? errors.to : undefined}
          />
        </div>

        <div className="lg:w-3/12 md:w-1/2 w-full">
          <div className="flex justify-center   items-center">
            <ArrowButton isButton type="submit">
              Discover Price
            </ArrowButton>
          </div>
        </div>
      </form>
    </Wrapper>
  );
}

export default withFormik({
  mapPropsToValues: () => ({
    occasion: '',
    from: '',
    to: '',
  }),
  validationSchema: Yup.object().shape({
    occasion: Yup.string().required('Please select a occasion'),
    from: Yup.string().required('Enter City Name'),
    to: Yup.string().required('Enter City Name'),
  }),
  handleSubmit: (values, { setSubmitting, props }) => {
    props.onSubmit(values).finally(() => {
      setSubmitting(false);
    });
  },
  displayName: formId, // helps with React DevTools
})(BookingForm);
