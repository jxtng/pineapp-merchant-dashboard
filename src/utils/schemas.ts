import * as Yup from 'yup';

export const registerFormSchema = Yup.object().shape({
  merchant_category: Yup.string().required('Please Select a category'),
  phone_number: Yup.string()
    .required()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(11, 'Must be exactly 11 digits')
    .max(11, 'Must be exactly 11 digits')
    .required('Phone Number is required'),
  password: Yup.string().required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

export const loginFormSchema = Yup.object().shape({
  phone_number: Yup.string()
    .required()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .max(11, 'Must be exactly 10 digits')
    .required('Phone Number is required'),
  password: Yup.string().required('Password is required'),
});
