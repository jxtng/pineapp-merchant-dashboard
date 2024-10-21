import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { MechantCategoryTypes } from '@/src/api/types';
import { authAtom } from '@/src/store/authAtoms';
import { notify } from '@/src/utils/function';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
const useMerchantCategory = () => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const categories = useQuery({
    queryKey: ['merchantCategories'],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.superAdmin.MERCHANT_CATEGORY);
      return response.data;
    },
    staleTime: 1000 * 60 * 15, // 5 minutes
    refetchInterval: 1000 * 60 * 15, // 5 minutes
  });

  const createCategory = useMutation({
    mutationFn: async (credentials: MechantCategoryTypes['payload']) => {
      const response = await api.post<MechantCategoryTypes['response']>(
        APIEndpoints.superAdmin.MERCHANT_CATEGORY,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: () => {
      notify('Category Created Successfully', { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['merchantCategories'] });
    },
  });

  const updateCategory = useMutation({
    mutationFn: async ({ id, ...rest }: MechantCategoryTypes['payload']) => {
      const response = await api.put<MechantCategoryTypes['response']>(
        `${APIEndpoints.superAdmin.MERCHANT_CATEGORY}/${id}`,
        rest
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: () => {
      notify('Category Updated Successfully', { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['merchantCategories'] });
    },
  });

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete<MechantCategoryTypes['response']>(
        `${APIEndpoints.superAdmin.MERCHANT_CATEGORY}/${id}`
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: () => {
      notify('Category deleted Successfully!', { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['merchantCategories'] });
    },
  });
  return {
    categories,
    page,
    setPage,
    createCategory,
    deleteCategory,
    updateCategory,
  };
};

export default useMerchantCategory;

export const useMerchants = (page: number = 1, query: string = '') => {
  const merchants = useQuery({
    queryKey: ['merchants', page, query],
    queryFn: async () => {
      const params: any = {
        page,
      };
      if (query) {
        params.query = query;
      }
      const response = await api.get(APIEndpoints.superAdmin.MERCHANTS, {
        params,
      });
      return response.data;
    },
    staleTime: 1000 * 60 * 15, // 5 minutes
    refetchInterval: 1000 * 60 * 15, // 5 minutes
  });

  return { merchants };
};
export const useGetMerchantDetails = () => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['merchant', auth?.merchant],
    queryFn: async () => {
      const response = await api.get(`/merchants/${auth?.merchant}/`);
      return response.data;
    },
    staleTime: Infinity,
  });
};
