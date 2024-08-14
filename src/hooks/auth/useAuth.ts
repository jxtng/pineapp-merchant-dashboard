import { useFormik } from 'formik';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import { registerNumber } from '../../store/uiAtoms';
import useAuthQueries from './useAuthQueries';

const useAuth = () => {
  const [, setPhoneNumber] = useAtom(registerNumber);
  const { registerMutation, loginMutation, verifyMutation, logoutMutation } =
    useAuthQueries();
  const router = useRouter();
  const registerForm = useFormik({
    initialValues: {
      merchant_category: '',
      phone_number: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registerFormSchema,
    onSubmit: (values) => {
      setPhoneNumber(values.phone_number);
      const res = registerMutation.mutateAsync(values);
      console.log({ res });
      // router.push('/verify');
    },
  });

  return { registerForm, registerMutation };
};

export default useAuth;

const registerFormSchema = Yup.object().shape({
  merchant_category: Yup.string().required('Please Select a category'),
  phone_number: Yup.string()
    .required()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .max(10, 'Must be exactly 10 digits')
    .required('Phone Number is required'),
  password: Yup.string().required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});
