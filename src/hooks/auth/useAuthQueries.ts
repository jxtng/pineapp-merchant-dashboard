import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import {
  LoginPayload,
  LoginResponse,
  OnBoardingResponse,
  RegisterPayload,
} from '@/src/api/types';
import { authAtom } from '@/src/store/authAtoms';
import { OnboardingFormData } from '@/src/utils/formData';
import { notify } from '@/src/utils/function';
import { useMutation } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { getDecodedJwtToken } from './useDecodedJwtToken';

const useAuthQueries = () => {
  const [, setAuth] = useAtom(authAtom);
  const router = useRouter();
  const registerMutation = useMutation({
    mutationFn: async (
      credentials: RegisterPayload
    ): Promise<{ message: string }> => {
      return api.post(APIEndpoints.auth.REGISTER, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
      router.push('/verify');
    },
  });
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginPayload): Promise<LoginResponse> => {
      return api.post(APIEndpoints.auth.LOGIN, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
      Cookies.set('token', data.data.token);
      const decodedToken: any = getDecodedJwtToken(data.data.token);
      console.log({ decodedToken });
      setAuth({ ...decodedToken, isAuthenticated: true });

      router.push(getRedirectUrl(decodedToken?.type?.toLowerCase()));
    },
  });
  const verifyMutation = useMutation({
    mutationFn: async ({
      phone_number,
      ...rest
    }: {
      phone_number: string;
      otp: string;
    }): Promise<{ message: string }> => {
      return api.post(`${APIEndpoints.auth.VERIFY}/${phone_number}`, rest);
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
      router.push('/verify');
    },
  });
  const logoutMutation = useMutation({
    mutationFn: async ({
      phone_number,
      ...rest
    }: {
      phone_number: string;
      otp: '';
    }) => {
      return api.get(APIEndpoints.auth.LOGOUT);
    },
  });

  const onBoardingMutation = useMutation({
    mutationFn: async (
      credentials: OnboardingFormData
    ): Promise<OnBoardingResponse> => {
      return api.post(APIEndpoints.auth.MERCHANTS, credentials, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
    },
  });

  return {
    registerMutation,
    loginMutation,
    verifyMutation,
    logoutMutation,
    onBoardingMutation,
  };
};

export default useAuthQueries;
function getRedirectUrl(type: string): string {
  switch (type) {
    case 'user':
      return '/onBoarding';
    case 'merchant':
      return '/merchant';
    case 'superadmin':
      return '/home';
    default:
      return '/';
  }
}
