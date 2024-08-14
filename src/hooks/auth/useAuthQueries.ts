import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { RegisterPayload } from '@/src/api/types';
import { useMutation } from '@tanstack/react-query';

const useAuthQueries = () => {
  const registerMutation = useMutation({
    mutationFn: async (credentials: RegisterPayload) => {
      return api.post(APIEndpoints.auth.REGISTER, credentials);
    },
  });
  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      return api.post(APIEndpoints.auth.LOGIN, credentials);
    },
  });
  const verifyMutation = useMutation({
    mutationFn: async ({
      phone_number,
      ...rest
    }: {
      phone_number: string;
      otp: '';
    }) => {
      return api.post(`${APIEndpoints.auth.VERIFY}/${phone_number}`, rest);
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
