import { loginFormSchema, registerFormSchema } from "@/src/utils/schemas";
import {
  formValidationSchema1,
  formValidationSchema2,
} from "@/src/utils/validations";
import { useFormik } from "formik";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerEmail, registerNumber } from "../../store/uiAtoms";
import useAuthQueries from "./useAuthQueries";

const useAuth = () => {
  const [phoneNumber, setPhoneNumber] = useAtom(registerNumber);
  const [email, setEmail] = useAtom(registerEmail);
  const [OTP, setOTP] = useState("");
  const [view, setView] = useState("main");
  const [onboardingStep, setOnboardingStep] = useState(1);
  const {
    registerMutation,
    loginMutation,
    verifyMutation,
    logoutMutation,
    onBoardingMutation,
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
    },
    validationSchema: registerFormSchema,
    onSubmit: async (values) => {
      setPhoneNumber(values.phone_number);
      setEmail(values.email);
      await registerMutation.mutateAsync(values);
    },
  });

  /**
   * Verification functions
   */

  function handleOtpChange(OTP: string) {
    setOTP(OTP);
  }

  const handleVerify = async () => {
    await verifyMutation.mutateAsync({ phone_number: phoneNumber, otp: OTP });
  };

  /**
   * Login functions
   */

  const loginForm = useFormik({
    initialValues: {
      phone_number: "",
      password: "",
    },
    validationSchema: loginFormSchema,
    onSubmit: async (values) => {
      setPhoneNumber(values.phone_number);
      await loginMutation.mutateAsync(values);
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
  };
};

export default useAuth;
