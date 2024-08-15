import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { LoginPayload, LoginResponse, RegisterPayload } from '@/src/api/types';
import { notify } from '@/src/utils/function';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { getDecodedJwtToken } from './useDecodedJwtToken';
import { useAtom } from 'jotai';
import { authAtom } from '@/src/store/authAtoms';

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
      setAuth(decodedToken);
      // router.push('/verify');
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

  return { registerMutation, loginMutation, verifyMutation, logoutMutation };
};

export default useAuthQueries;
