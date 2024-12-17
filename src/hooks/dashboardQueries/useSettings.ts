import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { authAtom } from '@/src/store/authAtoms';
import { notify } from '@/src/utils/function';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';

const useUserProfile = () => {
  const [auth, setAuth] = useAtom<any>(authAtom);
  const queryClient = useQueryClient();
  const user = useQuery({
    queryKey: ['userProfile', auth?.id],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.user.MY_PROFILE);
      return response.data;
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchInterval: 60 * 60 * 1000, // 1 hour
  });
  const updateProfileMutation = useMutation({
    mutationFn: async (credentials: any): Promise<any> => {
      return api.put(APIEndpoints.user.UPDATE_PROFILE, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    },
  });
  return { user, updateProfileMutation };
};

export default useUserProfile;

export const useMerchantProfile = () => {
  const [auth] = useAtom<any>(authAtom);
  const queryClient = useQueryClient();
  const merchantDetails = useQuery({
    queryKey: ['merchantDetails', auth?.id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.user.MY_BUSINESS(auth?.merchant)
      );
      return response.data;
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchInterval: 60 * 60 * 1000, // 1 hour
  });

  const updateBusinessInfoMutation = useMutation({
    mutationFn: async (credentials: any): Promise<any> => {
      return api.put(
        APIEndpoints.user.MY_BUSINESS(auth?.merchant),
        credentials
      );
    },
    onError: (error) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: (data) => {
      notify(data.message, { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['merchantDetails'] });
    },
  });
  return { merchantDetails, updateBusinessInfoMutation };
};

export const useGetLogistics = (page: number = 1, query: string = '') => {
  return useQuery({
    queryKey: ['logistics'],
    queryFn: async () => {
      const response = await api.get('/logistics');
      console.log('Api resonse', response.data)
      return response.data;
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchInterval: 60 * 60 * 1000, // 1 hour
  });
};
