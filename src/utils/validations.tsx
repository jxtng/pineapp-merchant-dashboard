import * as Yup from "yup";

export const formValidationSchema1 = Yup.object().shape({
  businessName: Yup.string().required("Business name is required"),
  businessOwnersName: Yup.string().required(
    "Business owner’s name is required"
  ),
  merchantCategory: Yup.string().required("Merchant category is required"),
  merchantLocation: Yup.string().required("Merchant location is required"),
  CAC: Yup.string().required("CAC is required"),
  TIN: Yup.string().required("TIN is required"),
  homeAddress: Yup.string().required("Home address is required"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number is not valid"),
  businessPhoneNumber: Yup.string()
    .required("Business phone number is required")
    .matches(/^[0-9]+$/, "Business phone number is not valid"),
});

const bankSchema = Yup.object().shape({
  accountName: Yup.string().required("Account name is required"),
  accountNumber: Yup.string()
    .required("Account number is required")
    .matches(/^[0-9]+$/, "Account number is not valid"),
  selectBank: Yup.string().required("Select bank is required"),
});

const servicesSchema = Yup.object().shape({
  productName: Yup.string().required("Product name is required"),
  itemsDescription: Yup.string().required("Items description is required"),
  productCategory: Yup.string().required("Product category is required"),
  quantityOfProduct: Yup.number()
    .required("Quantity of product is required")
    .positive("Quantity must be positive")
    .integer("Quantity must be an integer"),
  pricePerRate: Yup.string().required("Price per rate is required"),
  discountedPrice: Yup.string().required("Discounted price is required"),
});

export const formValidationSchema2 = Yup.object().shape({
  banks: Yup.array().of(bankSchema).min(1, "At least one bank is required"),
  workingDaysFrom: Yup.string().required("Working days from is required"),
  workingDaysTo: Yup.string().required("Working days to is required"),
  openingTimeFrom: Yup.string().required("Opening time from is required"),
  openingTimeTo: Yup.string().required("Opening time to is required"),
  NumberOfEmployee: Yup.string().required("Number of employees is required"),
  services: Yup.array()
    .of(servicesSchema)
    .min(1, "At least one Service is required"),
});
