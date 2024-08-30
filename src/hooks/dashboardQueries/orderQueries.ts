import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { OrderQueryTypes } from "@/src/api/types";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

function useOrderQueries() {
  const [merchant_id, setMerchant_id] = React.useState("");
  const [order_id, setOrder_id] = React.useState("");
  const queryClient = useQueryClient();
  const allOrders = useQuery({
    queryKey: ["allOrders"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.order.GET_ALL_ORDERS(merchant_id)
      );
      return response.data;
    },
  });
  const singleOrder = useQuery({
    queryKey: ["singleOrder", merchant_id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.order.GET_ORDER_DETAILS({
          merchant_id,
          order_id,
        })
      );
      return response.data;
    },
  });
  const createOrder = useMutation({
    mutationFn: async (credentials: OrderQueryTypes["order"]["payload"]) => {
      const response = await api.post<OrderQueryTypes["order"]["response"]>(
        APIEndpoints.order.CREATE_ORDERS(merchant_id),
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
    mutationFn: async ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => {
      const response = await api.delete(
        APIEndpoints.order.DELETE_ORDER({
          merchant_id,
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
      ["singleMerchantProduct", merchant_id],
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
    setMerchant_id,
  };
}

export default useOrderQueries;
