import api from '@/src/api/axios';
import { notify } from '@/src/utils/function';
import { useMutation, useQuery } from '@tanstack/react-query';

export const useGetAccountByReference = (reference: string) => {
  return useQuery({
    queryKey: ['account', reference],
    queryFn: async () => {
      const response = await api.get(`/accounts/reference/${reference}`);
      return response.data;
    },
    enabled: Boolean(reference),
  });
};

export const useAccountsMutations = () => {
  const intitateTransfer = useMutation({
    mutationFn: async (transferData: any) => {
      const response = await api.post(`/accounts/transfer`, transferData);
      return response.data;
    },
    onSuccess: () => notify('Account Transfer Successful', { type: 'success' }),
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
  });
  return { intitateTransfer };
};
