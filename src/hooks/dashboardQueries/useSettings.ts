import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { QuickAddStaffPayload } from "@/src/schemas/staff";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtom, useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { AxiosError } from "axios";

const useUserProfile = () => {
  const [auth, setAuth] = useAtom<any>(authAtom);
  const queryClient = useQueryClient();
  const user = useQuery({
    queryKey: ["userProfile", auth?.id],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.user.MY_PROFILE);
      return response.data;
    },
    staleTime: 60 * 60 * 1000,
    refetchInterval: 60 * 60 * 1000,
    enabled: !!auth?.isAuthenticated && !!auth?.id,
    retry: false,
  });
  const updateProfileMutation = useMutation({
    mutationFn: async (credentials: any): Promise<any> => {
      return api.put(APIEndpoints.user.UPDATE_PROFILE, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
  return { user, updateProfileMutation };
};

export default useUserProfile;

export const useMerchantProfile = () => {
  const [auth] = useAtom<any>(authAtom);
  const queryClient = useQueryClient();
  const merchantDetails = useQuery({
    queryKey: ["merchantDetails", auth?.id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.user.MY_BUSINESS(auth?.merchant)
      );
      return response.data;
    },
    staleTime: 60 * 60 * 1000,
    refetchInterval: 60 * 60 * 1000,
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });

  const updateBusinessInfoMutation = useMutation({
    mutationFn: async (credentials: any): Promise<any> => {
      return api.put(
        APIEndpoints.user.MY_BUSINESS(auth?.merchant),
        credentials
      );
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["merchantDetails"] });
    },
  });
  return { merchantDetails, updateBusinessInfoMutation };
};

export const useGetLogistics = (page: number = 1, query: string = "") => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["logistics", auth?.merchant],
    queryFn: async () => {
      try {
        const response = await api.get("/logistics");
        return response.data;
      } catch (error) {
        console.error("Error fetching logistics:", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchInterval: 60 * 60 * 1000, // 1 hour
  });
};

export const useFetchSubscribedLogistics = (merchantId: string) => {
  return useQuery({
    queryKey: ["subscribedLogistics", merchantId],
    queryFn: async () => {
      if (!merchantId) throw new Error("Merchant ID is required");
      const response = await api.get(
        APIEndpoints.logistics.FETCH_SUBSCRIBED_LOGISTICS(merchantId)
      );
      return response.data;
    },
    staleTime: 60 * 60 * 1000,
    refetchInterval: 60 * 60 * 1000,
  });
};

export const useSubscribeLogistics = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      merchantId,
      logisticsId,
    }: {
      merchantId: string;
      logisticsId: string;
    }) => {
      if (!merchantId || !logisticsId)
        throw new Error("Merchant ID or Logistics ID is missing");
      try {
        const response = await api.put(
          APIEndpoints.logistics.SUBSCRIBE(merchantId, logisticsId)
        );
        return response.data;
      } catch (error) {
        console.error("API Subscribe Error:", error);
        throw error;
      }
    },
    onError: (error) => {
      let errorMessage = "You are already subscribed to this logistics company";

      if (error && (error as AxiosError).response?.data) {
        const errorData = (error as AxiosError).response?.data as {
          message?: string;
        };
        errorMessage = errorData?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      console.error("Subscription Failed:", errorMessage);
      notify(errorMessage, { type: "error" });
    },
    onSuccess: (data) => {
      const successMessage = data?.message || "Subscription successful!";
      notify(successMessage, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["subscribedLogistics"] });
    },
  });
};

export const useUnsubscribeLogistics = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      merchantId,
      logisticsId,
    }: {
      merchantId: string;
      logisticsId: string;
    }) => {
      if (!merchantId || !logisticsId)
        throw new Error("Merchant ID or Logistics ID is missing");

      try {
        const response = await api.put(
          APIEndpoints.logistics.UNSUBSCRIBE(merchantId, logisticsId)
        );
        return response.data;
      } catch (error) {
        console.error("API Unsubscribe Error:", error);
        throw error;
      }
    },
    onError: (error) => {
      let errorMessage = "An unknown error occurred";

      if (error && (error as AxiosError).response?.data) {
        const errorData = (error as AxiosError).response?.data as {
          message?: string;
        };
        errorMessage = errorData?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      console.error(" Unsubscription Failed:", errorMessage);
      notify(errorMessage, { type: "error" });
    },
    onSuccess: (data, { merchantId }) => {
      const successMessage = data?.message || "Unsubscription successful!";
      notify(successMessage, { type: "success" });

      queryClient.invalidateQueries({ queryKey: ["logistics"] });
      queryClient.invalidateQueries({
        queryKey: ["subscribedLogistics", merchantId],
      });
    },
  });
};

export const useQuickAddStaff = () => {
  const auth = useAtomValue<any>(authAtom);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: QuickAddStaffPayload) => {
      const response = await api.post(
        APIEndpoints.merchantStaff.QUICK_ADD_STAFF(auth?.merchant),
        data
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Staff added successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allPermissions"] });
    },
  });
};
