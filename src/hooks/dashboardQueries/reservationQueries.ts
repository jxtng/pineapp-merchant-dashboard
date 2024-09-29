import api from '@/src/api/axios';
import { APIEndpoints } from '@/src/api/endpoints';
import { ReservationQueryTypes } from '@/src/api/types';
import { authAtom } from '@/src/store/authAtoms';
import { notify } from '@/src/utils/function';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

export const useReservationMutations = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  const createCategoryMutation = useMutation({
    mutationFn: async (
      credentials: ReservationQueryTypes['reservationCategory']['payload']
    ) => {
      const response = await api.post<
        ReservationQueryTypes['reservationCategory']['response']
      >(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/category`,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: () => {
      notify('Category Created Successfully', { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['reservation_categories'] });
    },
  });

  const createReservationMutation = useMutation({
    mutationFn: async (
      credentials: ReservationQueryTypes['reservation']['payload']
    ) => {
      const response = await api.post<
        ReservationQueryTypes['reservation']['response']
      >(APIEndpoints.reservation.RESERVATIONS(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: 'error' });
    },
    onSuccess: () => {
      notify('Reservation Created Successfully', { type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
    },
  });

  return { createCategoryMutation, createReservationMutation };
};

export const useGetReservations = (
  page: number = 1,
  { type, query }: { type: 'date' | 'search'; query: string }
) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['reservations', auth?.merchant, page, query],
    queryFn: async () => {
      const params: any = {
        page,
      };

      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/${
          type === 'search' ? 'search' : 'date/' + query
        }`,
        {
          params,
        }
      );
      return response.data;
    },
    enabled: Boolean(type),
    placeholderData: keepPreviousData,
  });
};
export const useGetReservationCategory = (type: 'room' | 'table') => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ['reservation_categories', auth?.merchant, type],
    queryFn: async () => {
      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/category`,
        {
          params: { type },
        }
      );
      return response.data;
    },
    select: (data) =>
      data.categories?.map((category: any) => ({
        ...category,
        label: category.name,
      })),
    enabled: Boolean(type),
    placeholderData: keepPreviousData,
  });
};

export const useSingleReservations = (resId: string) => {
  const auth: any = useAtomValue(authAtom);
  const singleReservation = useQuery({
    queryKey: ['singleReservation', resId],
    queryFn: async () => {
      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/${resId}`
      );
      return response.data;
    },
    enabled: !!resId,
  });
  return { singleReservation };
};
