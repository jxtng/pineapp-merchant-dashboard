import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { authAtom } from '@/src/store/authAtoms';
import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
export const dayLabels = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];
const useDashBoardQueries = () => {
  const auth: any = useAtomValue(authAtom);
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['merchant_dashboard'],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.dashBoard.MERCHANT_DASHBOARD(auth?.merchant)
      );
      return response.data;
    },
  });

  const statsValues = [
    {
      amount: data?.summary?.totalSales,
      date: '20 June 2024',
      tag: 'Total Sales',
      uData: [2, 9, 3, 6, 3, 4, 2],
      xLabels: dayLabels,
    },
    {
      amount: data?.summary?.averageOrderValue,
      date: 'June 17th - June 23rd',
      tag: 'Average Order',
      uData: [2, 3, 4, 4, 3, 5, 2],
      xLabels: dayLabels,
    },
    {
      amount: data?.summary?.totalOrders,
      date: 'June 2024',
      tag: 'Total Orders',
      uData: [2, 3, 8, 4, 2, 5, 7],
      xLabels: dayLabels,
    },
  ];

  return { statsValues, data, isLoading, isFetching };
};

export default useDashBoardQueries;

export const useGetProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await api.get(`/users/me`);
      return response.data;
    },
    staleTime: 0,
    refetchInterval: 0,
  });
};
