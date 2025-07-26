import * as yup from "yup";

export const phoneNumberSchema = yup
  .string()
  .matches(/^[0-9]+$/, "Must be only digits")
  .min(10, "Number must be 10 or 11 digits")
  .max(15, "Number should not exceed 15 digits (country code included).");
// .transform((val) => (val.length === 10 ? "0" + val : val));

export const registerFormSchema = yup.object().shape({
  phone_number: phoneNumberSchema.required("Phone Number is required"),
  password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,64}$/,
      "Password requirements not met."
    ),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  businessCategory: yup.string().required("Business category is required"),
});

export const resetPasswordSchema = yup.object().shape({
  otp: yup
    .string()
    .matches(/\d{6}/, "OTP must be a 6 digit input")
    .required("OTP is required"),
  identifier: yup
    .string()
    .required(
      "User email or phone_number missing. Fill out forgot passowrd form before resetting password"
    ),
  new_password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,64}$/,
      "Password requirements not met."
    ),
  confirm_password: yup
    .string()
    .oneOf([yup.ref("new_password")], "Passwords must match")
    .required("Please confirm your password"),
});

export const loginFormSchema = yup
  .object()
  .shape({
    phone_number: yup
      .string()
      .test(
        "phone-or-email",
        "Phone number or email is required",
        function (value) {
          return !!(value || this.parent.email);
        }
      )
      .test(
        "phone-validation",
        "Invalid phone number format",
        function (value) {
          // Only validate if phone is being used (not email)
          if (value) {
            return /^[0-9]{11}$/.test(value);
          }
          return true;
        }
      ),
    email: yup
      .string()
      .test(
        "phone-or-email",
        "Phone number or email is required",
        function (value) {
          return !!(value || this.parent.phone_number);
        }
      )
      .test("email-validation", "Invalid email format", function (value) {
        // Only validate if email is being used (not phone)
        if (value) {
          return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value);
        }
        return true;
      }),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),
  })
  .test(
    "one-field-only",
    "Please provide either email or phone number, not both",
    function (values) {
      return (
        (!!values.email && !values.phone_number) ||
        (!values.email && !!values.phone_number)
      );
    }
  );

export const forgotPasswordFormSchema = yup.object().shape({
  email: yup.string().email().required("Email is required"),
});

export const forgotPasswordPhoneFormSchema = yup.object().shape({
  phone_number: yup
    .string()
    .matches(/^[0-9]{10,11}$/, "Phone number is not valid")
    .required("Phone number is required"),
});

export const newStaffSchema = yup.object().shape({
  name: yup.string().required("Staff name is required"),
  phone_number: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number is not valid"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  salary: yup
    .number()
    .min(10000, "Salary must be a number greater than 10,000")
    .required("Salary is required"),
  details: yup.string(),
  shifts: yup
    .array()
    .of(
      yup.object().shape({
        day: yup.string().required("Shift day is required"),
        start_time: yup.string().required("Start time is required"),
        end_time: yup.string().required("Close time is required"),
      })
    )
    .required("Must have shift")
    .min(1, "Minimum of 1 shifts required"),
  image: yup.string(),
  role: yup.string().required("Role is required"),
  account_details: yup
    .object()
    .shape({
      account_name: yup.string(),
      account_number: yup
        .string()
        // .required("Account number is required")
        .matches(/^[0-9]+$/, "Account number is not valid"),
      bank: yup
        .object()
        .shape({
          name: yup.string(),
          code: yup.string(),
        })
        .nullable(),
      // .required("This field is required."),
    })
    .required("Must have account details"),
});

export const staffPerformanceSchema = yup.object().shape({
  staff_id: yup.string().required("Selecting a staff is required"),
  review_start_date: yup.string().required("Review start date is required"),
  review_end_date: yup.string().required("Review end date is required"),
  metrics: yup
    .array()
    .of(
      yup.object().shape({
        name: yup.string().required("Metric name is required"),
        score: yup.number().required("Metric score is required"),
        status: yup
          .string()
          .uppercase()
          .oneOf(["POOR", "FAIR", "GOOD", "VERY_GOOD", "EXCELLENT"]),
      })
    )
    .min(1, "You need to create at least one metric"),
  next_steps: yup.string(),
});

export const newTaskSchema = yup.object().shape({
  staff_id: yup.string().required("Staff ID is required"),
  title: yup.string().required("Task title is required"),
  inception_date: yup.string().required("Inception date is required"),
  deadline: yup.string().required("Deadline is required"),
  description: yup.string().optional(),
});

export const merchantCategorySchema = yup.object().shape({
  name: yup.string().required("category name is required"),
  tax_percentage: yup.string().required("tax percentage is required"),
});

export const reservationCategorySchema = yup.object().shape({
  name: yup.string().required("category name is required"),
  columns: yup
    .number()
    .min(1, "cannot be less than 1")
    .required("This field is required"),
});

export const newReservationSchema = yup.object().shape({
  reserved_for: yup.string().required("Field is required"),
  reserved_for_name: yup.string().required("Field is required"),
  reservable: yup.string().required("Field is required"),
  checkin_date: yup.string().required("Field is required"),
  checkin_time: yup.string().required("Field is required"),
  checkout_date: yup.string().required("Field is required"),
  checkout_time: yup.string().required("Field is required"),
  // Custom validation to ensure checkout is after checkin
  test: yup
    .string()
    .test("chronological-order", "Checkout must be after checkin", function () {
      const { checkin_date, checkin_time, checkout_date, checkout_time } =
        this.parent;
      const checkinDateTime = new Date(`${checkin_date}T${checkin_time}`);
      const checkoutDateTime = new Date(`${checkout_date}T${checkout_time}`);
      return checkoutDateTime > checkinDateTime;
    }),
  expected_number_of_guests: yup.number().required("Field is required"),
  third_party_contact: yup.object().shape({
    name: yup.string(),
    phone_number: yup
      .string()
      .matches(/^[0-9]{11}$/, "Phone number must be exactly 11 digits")
      .nullable(),
  }),
  customer_details: yup
    .object()
    .shape({
      title: yup.string().required("Field is required"),
      full_name: yup.string().required("Field is required"),
      id_type: yup.string().required("Field is required"),
      id_number: yup.string().required("Field is required"),
      phone_number: yup
        .string()
        .required("Phone number is required")
        .matches(/^[0-9]{11}$/, "Phone number must be exactly 11 digits"),
      email_address: yup
        .string()
        .required("Email is required")
        .email("Please enter a valid email address"),
    })
    .required(),
  other_details: yup.string(),
});

export const reservableSchema = yup.object().shape({
  name: yup.string().required("Field is required"),
  price: yup.number().required("Field is required"),
  capacity: yup.number().required("Field is required"),
  size: yup.number().when("type", {
    is: "room",
    then: (schema) => schema.required("Room size is required"),
    otherwise: (schema) => schema.optional(),
  }),
  description: yup.string(),
  amenity: yup.string(),
  type: yup.string(),
});

export const newOrderTicketThirdPartySchema = yup.object({
  state: yup.string().required("State is required"),
  lga: yup.string().required("LGA is required"),
  address: yup.string().required("Address is required"),
  recipientName: yup.string().required("Recipient name is required"),
  recipientContact: yup.string().required("Recipient contact is required"),
  deliveryProvider: yup.string().required("Delivery provider is required"),
});

export const newOrderTicketSchema = yup
  .object({
    customerName: yup.string().required("Customer name is required"),
    tableId: yup.string().required("Table ID is required"),
    customerNotes: yup.string(),
    internalNotes: yup.string(),
    deliveryMode: yup
      .string()
      .oneOf(["takeout", "thirdParty"])
      .required("Delivery mode is required"),
  })
  .when("deliveryMode", {
    is: "thirdParty",
    then: (schema) => schema.concat(newOrderTicketThirdPartySchema),
  });

export type NewOrderTicket = yup.InferType<typeof newOrderTicketSchema> &
  Partial<yup.InferType<typeof newOrderTicketThirdPartySchema>>;
