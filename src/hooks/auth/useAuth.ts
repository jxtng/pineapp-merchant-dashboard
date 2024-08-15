import { useFormik } from 'formik';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { registerNumber } from '../../store/uiAtoms';
import useAuthQueries from './useAuthQueries';
import { notify } from '@/src/utils/function';
import { useState } from 'react';
import { loginFormSchema, registerFormSchema } from '@/src/utils/schemas';

const useAuth = () => {
  const [phoneNumber, setPhoneNumber] = useAtom(registerNumber);

  const [OTP, setOTP] = useState('');
  const [view, setView] = useState('main');

  const { registerMutation, loginMutation, verifyMutation, logoutMutation } =
    useAuthQueries();

  const router = useRouter();

  /**
   * Registeration functions
   */
  const registerForm = useFormik({
    initialValues: {
      merchant_category: '',
      phone_number: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registerFormSchema,
    onSubmit: async (values) => {
      const { merchant_category, ...rest } = values;
      setPhoneNumber(values.phone_number);
      await registerMutation.mutateAsync(rest);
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
      setPhoneNumber(values.phone_number);
      await loginMutation.mutateAsync(values);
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
  };
};

export default useAuth;
