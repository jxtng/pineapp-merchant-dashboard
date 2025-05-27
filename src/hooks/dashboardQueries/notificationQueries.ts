import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

export const useGetAllNotification = () => {
  const auth = useAtomValue<any>(authAtom);

  return useQuery({
    queryKey: ["allNotification"],
    queryFn: async () => {
      const response = await api.get(
        `${APIEndpoints.notification.ALL_NOTIFICATION}?destination=MERCHANT`
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated,
    retry: false,
  });
};

export const useMarkAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notification_id: string) => {
      const response = await api.put(
        APIEndpoints.notification.MARK_NOTIFICATION(notification_id)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: any) => {
      notify(data.message, { type: "success" });

      queryClient.invalidateQueries({ queryKey: ["allNotification"] });
    },
  });
};
