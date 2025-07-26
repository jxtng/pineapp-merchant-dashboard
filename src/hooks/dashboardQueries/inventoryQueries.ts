import * as React from "react";
import api from "@/api/axios";
import { APIEndpoints } from "@/api/endpoints";
import { InventoryQueryTypes } from "@/api/types";
import { authAtom } from "@/store/authAtoms";
import { notify } from "@/lib/utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import {
  Inventory,
  InventoryCategory,
  InventoryFilters,
  InventoryMeta,
  NewInventory,
  NewInventoryCategory,
} from "@/features/inventories/schema";

export function useInventoryCategories() {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["allInventoryCategories", auth?.merchant],
    queryFn: async () => {
      const response = await api.get<{ categories: InventoryCategory[] }>(
        APIEndpoints.inventory.CATEGORY(auth?.merchant),
      );
      return response.data.categories;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
}

export function useInventorySummary() {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["inventorySummary", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.GET_INVENTORY_SUMMARY(auth?.merchant),
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
}

export function useInventoryCategoryMutations() {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();

  const createInventoryCategory = useMutation({
    mutationFn: async (credentials: NewInventoryCategory) => {
      const response = await api.post<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(APIEndpoints.inventory.CREATE_CATEGORY(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Category created successfully!", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allInventoryCategories"] });
    },
  });

  const updateInventoryCategory = useMutation({
    mutationFn: async ({
      _id,
      ...credentials
    }: NewInventoryCategory & { _id: string }) => {
      const response = await api.put<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(
        APIEndpoints.inventory.UPDATE_CATEGORY(auth?.merchant, _id),
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allInventoryCategories"] });
    },
  });

  return {
    createInventoryCategory,
    updateInventoryCategory,
  };
}

export function useInventoryMutations() {
  const auth: any = useAtomValue(authAtom);
  const [inventory_id, setInventory_id] = React.useState("");
  const queryClient = useQueryClient();

  const singleInventory = useQuery({
    queryKey: ["singlInventory", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.SINGLE_INVENTORY_ITEM({
          merchant_id: auth?.merchant,
          inventory_id,
        }),
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant && !!inventory_id,
    retry: false,
  });

  const createNewInventory = useMutation({
    mutationFn: async (credentials: NewInventory) => {
      const response = await api.post<
        InventoryQueryTypes["inventory"]["response"]
      >(
        APIEndpoints.inventory.CREATE_INVENTORY_ITEM(auth?.merchant),
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify("Inventory created successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  const updateInventory = useMutation({
    mutationFn: async ({
      _id,
      ...credentials
    }: Partial<NewInventory> & { _id: string }) => {
      const response = await api.put<
        InventoryQueryTypes["inventory"]["response"]
      >(
        APIEndpoints.inventory.UPDATE_INVENTORY_ITEM(auth?.merchant, _id),
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      notify(data.message || "Product updated successfully", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  const deleteInventory = useMutation({
    mutationFn: async (inventory_id: string) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_INVENTORY_ITEM({
          merchant_id: auth?.merchant,
          inventory_id,
        }),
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
    mutationFn: async (cat_id: string) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_CATEGORY({
          merchant_id: auth?.merchant,
          cat_id,
        }),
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

  const updateCategory = useMutation({
    mutationFn: async ({
      id,
      ...credentials
    }: InventoryQueryTypes["inventoryCategory"]["payload"]) => {
      const response = await api.put<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(
        APIEndpoints.inventory.UPDATE_CATEGORY(auth?.merchant, id as string),
        credentials,
      );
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

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allInventories"],
      ["allInventoryCategories", auth?.merchant],
      ["singleMerchantProduct", auth?.merchant],
      ["inventorySummary", auth?.merchant],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    singleInventory,
    createNewInventory,
    deleteInventory,
    deleteCategory,
    updateInventory,
    updateCategory,
    setInventory_id,
  };
}

export const useInventories = (params?: InventoryFilters) => {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["allInventories", auth?.merchant, params],
    queryFn: async () => {
      const response = await api.get<{
        inventory: Inventory[];
        meta: InventoryMeta;
      }>(APIEndpoints.inventory.GET_ALL_INVENTORY(auth?.merchant), { params });
      return response.data;
    },
  });
};
