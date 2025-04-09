import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { ReservationQueryTypes } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

export const useReservationMutations = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  const createCategoryMutation = useMutation({
    mutationFn: async (
      credentials: ReservationQueryTypes["reservationCategory"]["payload"]
    ) => {
      const response = await api.post<
        ReservationQueryTypes["reservationCategory"]["response"]
      >(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/category`,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Category Created Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["reservation_categories"] });
    },
  });
  const slotReservableMutation = useMutation({
    mutationFn: async ({ _id, ...credentials }: any) => {
      const response = await api.put<
        ReservationQueryTypes["reservationCategory"]["response"]
      >(
        `${APIEndpoints.reservation.RESERVABLES(auth?.merchant)}/${_id}`,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Category Created Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["reservation_categories"] });
    },
  });

  const createReservationMutation = useMutation({
    mutationFn: async (
      credentials: ReservationQueryTypes["reservation"]["payload"]
    ) => {
      const response = await api.post<
        ReservationQueryTypes["reservation"]["response"]
      >(APIEndpoints.reservation.RESERVATIONS(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Reservation Created Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });

  const updateReservationTableOrRoomMutation = useMutation({
    mutationFn: async ({ _id, ...credentials }: any) => {
      console.log({ credentials });
      const response = await api.put(
        `/merchants/${auth?.merchant}/reservations/${_id}`,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Reservation Updated Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["singleReservation"] });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });

  const updateReservationMutation = useMutation({
    mutationFn: async (credentials: any) => {
      console.log({ credentials });
      const response = await api.put(
        `/merchants/${auth?.merchant}/reservations/${credentials?.id}/status`,
        { status: credentials?.status }
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Reservation Created Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });

  const checkinCheckoutCancelReservation = useMutation({
    mutationFn: async (credentials: any) => {
      const response = await api.put(
        `/merchants/${auth?.merchant}/reservations/${credentials?.id}/${credentials?.type}`
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Reservation Updated Successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["singleReservation"] });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });

  return {
    createCategoryMutation,
    createReservationMutation,
    slotReservableMutation,
    updateReservationMutation,
    checkinCheckoutCancelReservation,
    updateReservationTableOrRoomMutation,
  };
};

export const useGetReservations = (query: string, cat_id: string) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["reservations", auth?.merchant, query, cat_id],
    queryFn: async () => {
      const params: any = {};
      if (cat_id) {
        params.category_id = cat_id;
      }
      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(
          auth?.merchant
        )}/date/${query}`,
        {
          params,
        }
      );
      return response.data;
    },
    enabled: Boolean(query) && Boolean(cat_id),
  });
};

export const useSearchReservations = (query: string) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["reservations", auth?.merchant, query],
    queryFn: async () => {
      const params: any = {};
      if (query) {
        params.query = query;
      }

      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/search`,
        {
          params,
        }
      );
      return response.data;
    },
    enabled: Boolean(query),
  });
};

export const useGetReservables = (
  page: number = 1,
  { type, query }: { type: "table" | "room"; query?: string }
) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["reservables", auth?.merchant, query],
    queryFn: async () => {
      const params: any = {
        page,
      };
      if (query) {
        params.query = query;
      }

      const response = await api.get(
        `${APIEndpoints.reservation.RESERVABLES(auth?.merchant)}/type/${type}`,
        {
          params,
        }
      );
      console.log({ response });
      return response.data;
    },
    enabled: Boolean(type),
  });
};
export const useGetReservationCategory = (type: "room" | "table") => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["reservation_categories", auth?.merchant, type],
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
  });
};

export const useSingleReservation = (resId: string) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["singleReservation", resId],
    queryFn: async () => {
      const response = await api.get(
        `${APIEndpoints.reservation.RESERVATIONS(auth?.merchant)}/${resId}`
      );
      return response.data;
    },
    enabled: !!resId,
  });
};

export const useGetAllReservations = (page = 1, searchQuery = "") => {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["allReservations", auth?.merchant, page, searchQuery],
    queryFn: async () => {
      const params: any = { page };

      if (searchQuery) {
        params.query = searchQuery;
      }

      const response = await api.get(
        APIEndpoints.reservation.RESERVATIONS(auth?.merchant),
        { params }
      );

      console.log("reservations response", response.data);
      return response.data;
    },
  });
};
