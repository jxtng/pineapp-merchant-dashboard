import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { authAtom } from '@/src/store/authAtoms';
import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

export const useGetMerchantTax = (page: number = 1, query: string = '') => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['allInventories', auth?.merchant, page, query],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.superAdmin.MERCHANTS_TAX(auth?.merchant),
        { params: { page, query } }
      );
      return response.data;
    },
  });
};
