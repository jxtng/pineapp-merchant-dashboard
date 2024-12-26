import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { authAtom } from '@/src/store/authAtoms';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

export const useGetInvoices = (page: number = 1, query: string = '') => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['invoices', auth?.merchant, page, query],
    queryFn: async () => {
      const params: any = {
        page,
      };
      if (query) {
        params.query = query;
      }
      const response = await api.get(
        APIEndpoints.order.GET_ALL_INVOICES(auth?.merchant),
        {
          params,
        }
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useGetInvoiceSummary = () => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['invoice summary', auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.order.GET_INVOICE_SUMMARY(auth?.merchant)
      );
      return response.data;

    },
    placeholderData: keepPreviousData,
  });
};
