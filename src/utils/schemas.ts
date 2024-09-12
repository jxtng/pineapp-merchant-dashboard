import * as Yup from 'yup';

export const registerFormSchema = Yup.object().shape({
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

export const newStaffSchema = Yup.object().shape({
  name: Yup.string().required('Staff name is required'),
  phone_number: Yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]+$/, 'Phone number is not valid'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  salary: Yup.number().required('Salary is required'),
  details: Yup.string(),
  shifts: Yup.array()
    .of(
      Yup.object().shape({
        day: Yup.string().required('Shift day is required'),
        start_time: Yup.string().required('Start time is required'),
        end_time: Yup.string().required('Close time is required'),
      })
    )
    .required('Must have shift')
    .min(1, 'Minimum of 1 shifts required'),
  address: Yup.string().required('Home address is required'),
  image: Yup.string(),
  role: Yup.string().required('Role is required'),
});

export const merchantCategorySchema = Yup.object().shape({
  name: Yup.string().required('category name is required'),
  tax_percentage: Yup.string().required('tax percentage is required'),
});
