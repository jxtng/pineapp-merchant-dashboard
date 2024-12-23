import * as Yup from "yup";

export const formValidationSchema1 = Yup.object().shape({
  name: Yup.string().required("Business name is required"),
  business_owner_name: Yup.string().required(
    "Business owner’s name is required"
  ),
  category: Yup.string().required("Merchant category is required"),
  //  category: Yup.string().required("Merchant category is required"),
  location: Yup.string().required("Merchant location is required"),
  cac: Yup.string().required("CAC is required"),
  tin_category: Yup.string().required("tin category is required"),
  tin: Yup.string().required("TIN is required"),
  address: Yup.string().required("Home address is required"),
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number is not valid"),
  business_phone: Yup.string()
    .required("Business phone number is required")
    .matches(/^[0-9]+$/, "Business phone number is not valid"),
});

const bankSchema = Yup.object().shape({
  account_name: Yup.string().required("Account name is required"),
  account_number: Yup.string()
    .required("Account number is required")
    .matches(/^[0-9]+$/, "Account number is not valid"),
  bank: Yup.object()
    .shape({
      name: Yup.string().required("Bank name is required"),
      code: Yup.string().required("Bank code is required"),
    })
    .nullable()
    .required("This field is required."),
});

const servicesSchema = Yup.object().shape({
  name: Yup.string().required("Product name is required"),
  description: Yup.string().required("Items description is required"),
  product_category: Yup.string().required("Product category is required"),
  quantity: Yup.number()
    .required("Quantity of product is required")
    .positive("Quantity must be positive")
    .integer("Quantity must be an integer"),
  price: Yup.string().required("Price per rate is required"),
  discount: Yup.string().required("Discounted price is required"),
});

export const formValidationSchema2 = Yup.object().shape({
  account_details: Yup.array()
    .of(bankSchema)
    .min(1, "At least one bank is required"),
  work_period: Yup.object().shape({
    day_from: Yup.string().required("Working days from is required"),
    day_to: Yup.string().required("Working days to is required"),
    open_time: Yup.string().required("Opening time from is required"),
    close_time: Yup.string().required("Opening time to is required"),
  }),
  nin: Yup.string().required("NIN is required"),
  bvn: Yup.string().required("BVN is required"),
  number_of_staff: Yup.string().required("Number of employees is required"),
  services: Yup.array()
    .of(servicesSchema)
    .min(1, "At least one Service is required"),
});

// export const inventoryValidationSchema = Yup.object().shape({
//   inventory: Yup.object().shape({
//     payload: Yup.object().shape({
//       name: Yup.string().required("Name is required"),
//       category: Yup.array().of(Yup.mixed()).required("Category is required"),
//
//       price: Yup.number()
//         .positive("Price must be a positive number")
//         .required("Price is required"),
//       availability: Yup.boolean().required("Availability status is required"),
//       rating: Yup.number().min(0).max(5).required("Rating is required"),
//       reviews: Yup.array().of(
//         Yup.object().shape({
//           user: Yup.string().required("User name is required"),
//           comment: Yup.string().required("Comment is required"),
//           rating: Yup.number().min(0).max(5).required("Rating is required"),
//         })
//       ),
//       discount: Yup.number().min(0).max(100).required("Discount is required"),
//       tags: Yup.array().of(Yup.mixed()).required("Tags are required"),
//       merchant: Yup.string().required("Merchant is required"),
//     }),
//   }),
// });

export const inventoryValidationSchema = Yup.object().shape({
  name: Yup.string().required("Product name is required"),
  category: Yup.array().nullable(),
  price: Yup.number().required("Price is required"),
  expected_revenue: Yup.number().required("Expected revenue is required"),
  description: Yup.string().required("Description is required"),
  availability: Yup.boolean().required("Availability is required"),
  rating: Yup.number(),
  inventory: Yup.number().required("Inventory count is required"),
  image: Yup.string().nullable(),
});
export const inventoryCategoryValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
});
export const inventorySettingsValidationSchema = Yup.object().shape({
  inventorySettings: Yup.object().shape({
    name: Yup.string().required("Product name is required"),
    category: Yup.array().of(Yup.mixed()).required("Category is required"),
    price: Yup.number()
      .positive("Price must be a positive number")
      .required("Price is required"),
    availability: Yup.boolean().required("Availability status is required"),
    rating: Yup.number().min(0).max(5).required("Rating is required"),
    discount: Yup.number().min(0).max(100).required("Discount is required"),
    tags: Yup.array().of(Yup.mixed()).required("Tags are required"),
    merchant: Yup.string().required("Merchant is required"),
  }),
});
