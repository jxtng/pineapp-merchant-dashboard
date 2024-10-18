import api from '@/src/api/axios';
import { useQuery } from '@tanstack/react-query';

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
