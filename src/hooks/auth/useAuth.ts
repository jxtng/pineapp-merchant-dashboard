import { useFormik } from 'formik';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { registerNumber } from '../../store/uiAtoms';
import useAuthQueries from './useAuthQueries';
import { useState } from 'react';
import { loginFormSchema, registerFormSchema } from '@/src/utils/schemas';
import {
  formValidationSchema1,
  formValidationSchema2,
} from '@/src/utils/validations';

const useAuth = () => {
  const [phoneNumber, setPhoneNumber] = useAtom(registerNumber);

  const [OTP, setOTP] = useState('');
  const [view, setView] = useState('main');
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
      phone_number: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registerFormSchema,
    onSubmit: async (values) => {
      console.log({
        values,
        message: 'got here',
      });
      setPhoneNumber(values.phone_number);
      await registerMutation.mutateAsync(values);
      console.log({
        values,
        message: 'got here',
      });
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
      phone_number: '',
      password: '',
    },
    validationSchema: loginFormSchema,
    onSubmit: async (values) => {
      console.log({
        values,
        message: 'got here',
      });
      setPhoneNumber(values.phone_number);
      await loginMutation.mutateAsync(values);
      console.log({
        values,
        message: 'got here too',
      });
    },
  });

  /**
   *onBoarding steps
   *
   */

  const onboardingForm1 = useFormik({
    initialValues: {
      name: '',
      business_owner_name: '',
      category: '',
      location: '',
      cac: '',
      tin: '',
      address: '',
      phone_number: '',
      business_phone: '',
    },
    validationSchema: formValidationSchema1,
    onSubmit: (values) => {
      // Handle first step submission
      setOnboardingStep(2);
    },
  });

  const onboardingForm2 = useFormik({
    initialValues: {
      account_details: [{ accountName: '', accountNumber: '', selectBank: '' }],
      workingDaysFrom: '',
      workingDaysTo: '',
      openingTimeFrom: '',
      openingTimeTo: '',
      number_of_staff: '',
      services: [
        {
          productName: '',
          itemsDescription: '',
          productCategory: '',
          quantityOfProduct: 0,
          pricePerRate: '',
          discountedPrice: '',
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
