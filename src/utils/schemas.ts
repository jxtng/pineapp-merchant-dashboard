import * as Yup from "yup";

export const phoneNumberSchema = Yup.string()
  .matches(/^[0-9]+$/, "Must be only digits")
  .min(10, "Must be 10 or 11 digits")
  .max(11, "Must should not exceed 11 digits")
  .transform((val) => (val.length === 10 ? "0" + val : val));

export const registerFormSchema = Yup.object().shape({
  phone_number: phoneNumberSchema.required("Phone Number is required"),
  password: Yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,64}$/,
      "Password requirements not met."
    ),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  businessCategory: Yup.string().required("Business category is required"),
});

export const resetPasswordSchema = Yup.object().shape({
  otp: Yup.string()
    .matches(/\d{6}/, "OTP must be a 6 digit input")
    .required("OTP is required"),
  identifier: Yup.string().required(
    "User email or phone_number missing. Fill out forgot passowrd form before resetting password"
  ),
  new_password: Yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,64}$/,
      "Password requirements not met."
    ),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("new_password")], "Passwords must match")
    .required("Please confirm your password"),
});

export const loginFormSchema = Yup.object()
  .shape({
    phone_number: Yup.string()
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
    email: Yup.string()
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
    password: Yup.string()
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

export const forgotPasswordFormSchema = Yup.object().shape({
  email: Yup.string().email().required("Email is required"),
});

export const forgotPasswordPhoneFormSchema = Yup.object().shape({
  phone_number: Yup.string()
    .matches(/^[0-9]{10,11}$/, "Phone number is not valid")
    .required("Phone number is required"),
});

export const newStaffSchema = Yup.object().shape({
  name: Yup.string().required("Staff name is required"),
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number is not valid"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  salary: Yup.number()
    .min(10000, "Salary must be a number greater than 10,000")
    .required("Salary is required"),
  details: Yup.string(),
  shifts: Yup.array()
    .of(
      Yup.object().shape({
        day: Yup.string().required("Shift day is required"),
        start_time: Yup.string().required("Start time is required"),
        end_time: Yup.string().required("Close time is required"),
      })
    )
    .required("Must have shift")
    .min(1, "Minimum of 1 shifts required"),
  image: Yup.string(),
  role: Yup.string().required("Role is required"),
  account_details: Yup.object()
    .shape({
      account_name: Yup.string(),
      account_number: Yup.string()
        // .required("Account number is required")
        .matches(/^[0-9]+$/, "Account number is not valid"),
      bank: Yup.object()
        .shape({
          name: Yup.string(),
          code: Yup.string(),
        })
        .nullable(),
      // .required("This field is required."),
    })
    .required("Must have account details"),
});

export const staffPerformanceSchema = Yup.object().shape({
  staff_id: Yup.string().required("Selecting a staff is required"),
  review_start_date: Yup.string().required("Review start date is required"),
  review_end_date: Yup.string().required("Review end date is required"),
  metrics: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required("Metric name is required"),
        score: Yup.number().required("Metric score is required"),
        status: Yup.string()
          .uppercase()
          .oneOf(["POOR", "FAIR", "GOOD", "VERY_GOOD", "EXCELLENT"]),
      })
    )
    .min(1, "You need to create at least one metric"),
  next_steps: Yup.string(),
});

export const newTaskSchema = Yup.object().shape({
  staff_id: Yup.string().required("Staff ID is required"),
  title: Yup.string().required("Task title is required"),
  inception_date: Yup.string().required("Inception date is required"),
  deadline: Yup.string().required("Deadline is required"),
  description: Yup.string().optional(),
});

export const merchantCategorySchema = Yup.object().shape({
  name: Yup.string().required("category name is required"),
  tax_percentage: Yup.string().required("tax percentage is required"),
});

export const reservationCategorySchema = Yup.object().shape({
  name: Yup.string().required("category name is required"),
  columns: Yup.number()
    .min(1, "cannot be less than 1")
    .required("This field is required"),
});

export const newReservationSchema = Yup.object().shape({
  reserved_for: Yup.string().required("Field is required"),
  reserved_for_name: Yup.string().required("Field is required"),
  reservable: Yup.string().required("Field is required"),
  checkin_date: Yup.string().required("Field is required"),
  checkin_time: Yup.string().required("Field is required"),
  checkout_date: Yup.string().required("Field is required"),
  checkout_time: Yup.string().required("Field is required"),
  // Custom validation to ensure checkout is after checkin
  test: Yup.string().test(
    "chronological-order",
    "Checkout must be after checkin",
    function () {
      const { checkin_date, checkin_time, checkout_date, checkout_time } =
        this.parent;
      const checkinDateTime = new Date(`${checkin_date}T${checkin_time}`);
      const checkoutDateTime = new Date(`${checkout_date}T${checkout_time}`);
      return checkoutDateTime > checkinDateTime;
    }
  ),
  expected_number_of_guests: Yup.number().required("Field is required"),
  third_party_contact: Yup.object().shape({
    name: Yup.string(),
    phone_number: Yup.string()
      .matches(/^[0-9]{11}$/, "Phone number must be exactly 11 digits")
      .nullable(),
  }),
  customer_details: Yup.object()
    .shape({
      title: Yup.string().required("Field is required"),
      full_name: Yup.string().required("Field is required"),
      id_type: Yup.string().required("Field is required"),
      id_number: Yup.string().required("Field is required"),
      phone_number: Yup.string()
        .required("Phone number is required")
        .matches(/^[0-9]{11}$/, "Phone number must be exactly 11 digits"),
      email_address: Yup.string()
        .required("Email is required")
        .email("Please enter a valid email address"),
    })
    .required(),
  other_details: Yup.string(),
});

export const reservableSchema = Yup.object().shape({
  name: Yup.string().required("Field is required"),
  price: Yup.number().required("Field is required"),
  capacity: Yup.number().required("Field is required"),
  size: Yup.number().when("type", {
    is: "room",
    then: (schema) => schema.required("Room size is required"),
    otherwise: (schema) => schema.optional(),
  }),
  description: Yup.string(),
  amenity: Yup.string(),
  type: Yup.string(),
});
