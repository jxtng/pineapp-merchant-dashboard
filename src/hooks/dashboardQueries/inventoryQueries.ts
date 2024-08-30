import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { InventoryQueryTypes } from "@/src/api/types";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

function useInventoryQueries() {
  const [merchant_id, setMerchant_id] = React.useState("");
  const [inventory_id, setInventory_id] = React.useState("");
  const queryClient = useQueryClient();
  const allInventories = useQuery({
    queryKey: ["allInventories"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.CREATE_INVENTORY_ITEM(merchant_id)
      );
      return response.data;
    },
  });
  const singleInventory = useQuery({
    queryKey: ["singlInventory", merchant_id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.SINGLE_INVENTORY_ITEM({
          merchant_id,
          inventory_id,
        })
      );
      return response.data;
    },
  });
  const createNewInventory = useMutation({
    mutationFn: async (
      credentials: InventoryQueryTypes["inventory"]["payload"]
    ) => {
      const response = await api.post<
        InventoryQueryTypes["inventory"]["response"]
      >(APIEndpoints.inventory.CREATE_INVENTORY_ITEM(merchant_id), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });
  const updateInventory = useMutation({
    mutationFn: async (
      credentials: InventoryQueryTypes["inventory"]["payload"]
    ) => {
      const response = await api.put<
        InventoryQueryTypes["inventory"]["response"]
      >(APIEndpoints.inventory.UPDATE_INVENTORY_ITEM(merchant_id), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const deleteInventory = useMutation({
    mutationFn: async ({
      merchant_id,
      inventory_id,
    }: {
      merchant_id: string;
      inventory_id: string;
    }) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_INVENTORY_ITEM({
          merchant_id,
          inventory_id,
        })
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      invalidateQueries();
      notify("inventory deleted successfully", { type: "success" });
    },
  });
  const deleteCategory = useMutation({
    mutationFn: async ({
      merchant_id,
      cat_id,
    }: {
      merchant_id: string;
      cat_id: string;
    }) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_CATEGORY({
          merchant_id,
          cat_id,
        })
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      invalidateQueries();
      notify("inventory deleted successfully", { type: "success" });
    },
  });

  const allCategories = useQuery({
    queryKey: ["allCategories"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.CATEGORY(merchant_id)
      );
      return response.data;
    },
  });
  const updateCategory = useMutation({
    mutationFn: async (
      credentials: InventoryQueryTypes["inventoryCategory"]["payload"]
    ) => {
      const response = await api.put<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(APIEndpoints.inventory.UPDATE_INVENTORY_ITEM(merchant_id), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventoryCategory"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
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
    allInventories,
    singleInventory,
    createNewInventory,
    deleteInventory,
    deleteCategory,
    allCategories,
    updateInventory,
    updateCategory,
    setInventory_id,
    setMerchant_id,
  };
}

export default useInventoryQueries;
