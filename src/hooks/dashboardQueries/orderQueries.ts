import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { Order, OrderQueryTypes } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";
import { useState } from "react";

function useOrderQueries(page: number = 0) {
  const auth: any = useAtomValue(authAtom);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [order_id, setOrder_id] = useState<string>("");
  const allOrders = useQuery<{
    orders: Order[];
    meta: {
      total: number;
      page: number;
      limit: number;
    };
  }>({
    queryKey: ["allOrders", auth?.merchant, page],
    queryFn: async () => {
      const params: any = {
        page: page + 1,
        limit: 10,
      };
      const response = await api.get(
        APIEndpoints.order.GET_ALL_ORDERS(auth?.merchant),
        {
          params,
        }
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
  const singleOrder = useQuery({
    queryKey: ["singleOrder", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.order.GET_ORDER_DETAILS({
          merchant_id: auth?.merchant,
          order_id,
        })
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant && !!order_id,
    retry: false,
  });

  const createOrder = useMutation({
    mutationFn: async (credentials: any) => {
      const response = await api.post(
        APIEndpoints.order.CREATE_ORDERS(auth?.merchant),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: OrderQueryTypes["order"]["response"]) => {
      notify(data.message || "Order created successfully", { type: "success" });
      router.push(`/dashboard/order`);
      invalidateQueries();
    },
  });

  const deleteOrder = useMutation({
    mutationFn: async (order_id: string) => {
      const response = await api.delete(
        APIEndpoints.order.DELETE_ORDER({
          merchant_id: auth?.merchant,
          order_id,
        })
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      invalidateQueries();
      notify("order deleted successfully", { type: "success" });
    },
  });

  const updateOrder = useMutation({
    mutationFn: async (credentials: any) => {
      const response = await api.put(
        APIEndpoints.order.UPDATE_ORDER_STATUS({
          merchant_id: auth?.merchant,
          order_id: credentials.order_id,
        }),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Status update failed", { type: "error" });
    },
    onSuccess: (data: OrderQueryTypes["order"]["response"]) => {
      notify(data.message || "Status updated successfully", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  const payOrder = useMutation({
    mutationFn: async (credentials: any) => {
      const response = await api.post(
        APIEndpoints.order.PROCESS_PAYMENT({
          merchant_id: auth?.merchant,
          order_id: credentials.transaction_id,
        }),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: OrderQueryTypes["order"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allOrders"],
      ["singleOrder", auth?.merchant],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };
  return {
    allOrders,
    createOrder,
    deleteOrder,
    singleOrder,
    payOrder,
    order_id,
    setOrder_id,
    updateOrder,
  };
}

export default useOrderQueries;
