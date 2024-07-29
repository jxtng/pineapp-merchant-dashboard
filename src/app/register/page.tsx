'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Select from '@/src/components/select/select';
import { registerNumber } from '@/src/store/uiAtoms';
import { merchantCategories } from '@/src/utils/mockdata';
import { useFormik } from 'formik';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  merchant_category: Yup.string().required('Please Select a category'),
  phone_number: Yup.string()
    .required()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .max(10, 'Must be exactly 10 digits')
    .required('Phone Number is required'),
  password: Yup.string().required('Password is required'),
  confirm_password: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});
export default function Register() {
  const [, setPhoneNumber] = useAtom(registerNumber);
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      merchant_category: '',
      phone_number: '',
      password: '',
      confirm_password: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // TODO: Implement form submission logic
      console.log({ values });
      setPhoneNumber(values.phone_number);
      router.push('/verify');
    },
  });

  return (
    <AuthLayout>
      <form onSubmit={formik.handleSubmit} className="flex-col flex gap-3 mb-6">
        <PrimaryInput
          name="phone_number"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          label="Phone Number"
          value={formik.values.phone_number}
          min={9}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          flag
          required={true}
          error={
            formik.touched.phone_number && !!formik.errors.phone_number
              ? formik.errors.phone_number
              : ''
          }
        />
        <Select
          name="merchant_category"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          value={formik.values.merchant_category}
          onSelect={(val: any) =>
            formik.setFieldValue('merchant_category', val.value)
          }
          options={merchantCategories}
          placeholder="Choose Business Category"
          label="Merchant Category"
          error={
            formik.touched.merchant_category &&
            !!formik.errors.merchant_category
              ? formik.errors.merchant_category
              : ''
          }
        />

        <PrimaryInput
          name="password"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.password && !!formik.errors.password
              ? formik.errors.password
              : ''
          }
        />

        <PrimaryInput
          name="confirm_password"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Password"
          value={formik.values.confirm_password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.confirm_password && !!formik.errors.confirm_password
              ? formik.errors.confirm_password
              : ''
          }
        />
        <PrimaryButton type="submit" variant="green" size="sm">
          Register
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
