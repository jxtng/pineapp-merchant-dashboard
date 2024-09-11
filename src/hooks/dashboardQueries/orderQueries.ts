import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { OrderQueryTypes } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import React from "react";

function useOrderQueries() {
  // const [merchant_id, setMerchant_id] = React.useState("");
  const auth: any = useAtomValue(authAtom);
  // console.log(auth);
  const [order_id, setOrder_id] = React.useState("");
  const queryClient = useQueryClient();
  const allOrders = useQuery({
    queryKey: ["allOrders"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.order.GET_ALL_ORDERS(auth?.merchant)
      );
      return response.data;
    },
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
  });
  const createOrder = useMutation({
    mutationFn: async (credentials: OrderQueryTypes["order"]["payload"]) => {
      const response = await api.post<OrderQueryTypes["order"]["response"]>(
        APIEndpoints.order.CREATE_ORDERS(auth?.merchant),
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

  const deleteOrder = useMutation({
    mutationFn: async ({ order_id }: { order_id: string }) => {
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

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allInventories"],
      ["singleMerchantProduct", auth?.merchant],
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
    setOrder_id,
  };
}

export default useOrderQueries;
