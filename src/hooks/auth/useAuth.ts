import {
  forgotPasswordFormSchema,
  forgotPasswordPhoneFormSchema,
  loginFormSchema,
  registerFormSchema,
  resetFormSchema,
} from "@/src/utils/schemas";
import {
  formValidationSchema1,
  formValidationSchema2,
} from "@/src/utils/validations";
import { useFormik } from "formik";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  registerEmail,
  registerNumber,
  registerToken,
} from "../../store/uiAtoms";
import useAuthQueries from "./useAuthQueries";

const useAuth = () => {
  const [phoneNumber, setPhoneNumber] = useAtom(registerNumber);
  const [email, setEmail] = useAtom(registerEmail);
  const [OTP, setOTP] = useAtom(registerToken);
  const [view, setView] = useState("main");
  const [businessName, setBusinessName] = useState("");

  const [onboardingStep, setOnboardingStep] = useState(1);
  const {
    registerMutation,
    forgotPasswordMutation,
    loginMutation,
    verifyMutation,
    onBoardingMutation,
    resetMutation,
    requestOTPMutation,
  } = useAuthQueries();

  const router = useRouter();

  /**
   * Registeration functions
   */
  const registerForm = useFormik({
    initialValues: {
      phone_number: "",
      email: "",
      password: "",
      confirmPassword: "",
      businessCategory: "",
    },
    validationSchema: registerFormSchema,
    onSubmit: async (values) => {
      setPhoneNumber(values.phone_number);
      setEmail(values.email);
      await registerMutation.mutateAsync(values);
    },
  });

  /**
   * Reset  functions
   */
  const resetForm = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetFormSchema,
    onSubmit: async (values) => {
      await resetMutation.mutateAsync({ ...values, token: OTP });
    },
  });

  /**
   * Verification functions
   */

  function handleOtpChange(OTP: string) {
    setOTP(OTP);
  }

  const handleVerify = async () => {
    const data: any = {
      otp: OTP,
    };
    // Include both identifiers if available, the verify mutation will handle which one to use
    if (phoneNumber) {
      data.phone_number = phoneNumber;
    }
    if (email) {
      data.email = email;
    }
    await verifyMutation.mutateAsync(data);
  };

  /**
   * Login functions
   */

  const loginForm = useFormik({
    initialValues: {
      phone_number: "",
      password: "",
      email: "",
    },
    validationSchema: loginFormSchema,
    onSubmit: async (values) => {
      const loginData = {
        password: values.password,
        ...(values.email
          ? { email: values.email }
          : { phone_number: values.phone_number }),
      };
      setPhoneNumber(values.phone_number);
      setEmail(values.email);
      await loginMutation.mutateAsync(loginData);
    },
  });

  /**
   * Registeration functions
   */
  const forgotPasswordForm = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: forgotPasswordFormSchema,
    onSubmit: async (values) => {
      setEmail(values.email);
      await forgotPasswordMutation.mutateAsync(values.email);
    },
  });

  const forgotPasswordPhoneForm = useFormik({
    initialValues: {
      phone_number: "",
    },
    validationSchema: forgotPasswordPhoneFormSchema,
    onSubmit: async (values) => {
      await forgotPasswordMutation.mutateAsync(values.phone_number);
    },
  });

  /**
   *onBoarding steps
   *
   */

  const onboardingForm1 = useFormik({
    initialValues: {
      name: "",
      business_owner_name: "",
      category: "",
      location: "",
      cac: "",
      tin: "",
      address: "",
      phone_number: "",
      business_phone: "",
      bvn: "",
      nin: "",
    },
    validationSchema: formValidationSchema1,
    onSubmit: (values) => {
      // Handle first step submission
      setOnboardingStep(2);
    },
  });

  const onboardingForm2 = useFormik({
    initialValues: {
      account_details: [{ accountName: "", accountNumber: "", selectBank: "" }],
      workingDaysFrom: "",
      workingDaysTo: "",
      openingTimeFrom: "",
      openingTimeTo: "",
      number_of_staff: "",
      services: [
        {
          productName: "",
          itemsDescription: "",
          productCategory: "",
          quantityOfProduct: 0,
          pricePerRate: "",
          discountedPrice: "",
        },
      ],
    },
    validationSchema: formValidationSchema2,
    onSubmit: async (values) => {
      // Handle final submission
      setOnboardingStep(3);
    },
  });

  /**
   * Returns every useful variables and functions for auth
   */
  return {
    registerForm,
    registerMutation,
    loginMutation,
    loginForm,
    phoneNumber,
    email,
    view,
    router,
    OTP,
    handleOtpChange,
    handleVerify,
    onboardingStep,
    setOnboardingStep,
    onBoardingMutation,
    onboardingForm1,
    onboardingForm2,
    forgotPasswordForm,
    forgotPasswordPhoneForm,
    forgotPasswordMutation,
    verifyMutation,
    resetForm,
    resetMutation,
    businessName,
    setBusinessName,
    requestOTPMutation,
  };
};

export default useAuth;
