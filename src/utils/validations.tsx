import * as Yup from 'yup';

export const formValidationSchema1 = Yup.object().shape({
  name: Yup.string().required('Business name is required'),
  business_owner_name: Yup.string().required(
    'Business owner’s name is required'
  ),
  category: Yup.string().required('Merchant category is required'),
  location: Yup.string().required('Merchant location is required'),
  cac: Yup.string().required('CAC is required'),
  tin: Yup.string().required('TIN is required'),
  address: Yup.string().required('Home address is required'),
  phone_number: Yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]+$/, 'Phone number is not valid'),
  business_phone: Yup.string()
    .required('Business phone number is required')
    .matches(/^[0-9]+$/, 'Business phone number is not valid'),
});

const bankSchema = Yup.object().shape({
  account_name: Yup.string().required('Account name is required'),
  account_number: Yup.string()
    .required('Account number is required')
    .matches(/^[0-9]+$/, 'Account number is not valid'),
  bank: Yup.object()
    .shape({
      name: Yup.string().required('Bank name is required'),
      code: Yup.string().required('Bank code is required'),
    })
    .nullable()
    .required('This field is required.'),
});

const servicesSchema = Yup.object().shape({
  name: Yup.string().required('Product name is required'),
  description: Yup.string().required('Items description is required'),
  product_category: Yup.string().required('Product category is required'),
  quantity: Yup.number()
    .required('Quantity of product is required')
    .positive('Quantity must be positive')
    .integer('Quantity must be an integer'),
  price: Yup.string().required('Price per rate is required'),
  discount: Yup.string().required('Discounted price is required'),
});

export const formValidationSchema2 = Yup.object().shape({
  account_details: Yup.array()
    .of(bankSchema)
    .min(1, 'At least one bank is required'),
  work_period: Yup.object().shape({
    day_from: Yup.string().required('Working days from is required'),
    day_to: Yup.string().required('Working days to is required'),
    open_time: Yup.string().required('Opening time from is required'),
    close_time: Yup.string().required('Opening time to is required'),
  }),
  number_of_staff: Yup.string().required('Number of employees is required'),
  services: Yup.array()
    .of(servicesSchema)
    .min(1, 'At least one Service is required'),
});
