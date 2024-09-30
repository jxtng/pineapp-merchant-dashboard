import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { InventoryQueryTypes } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import React from "react";

function useInventoryQueries() {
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
      >(
        APIEndpoints.inventory.CREATE_INVENTORY_ITEM(auth?.merchant),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      notify("Inventory created successfully!", { type: "success" });
      invalidateQueries();
    },
  });
  const updateInventory = useMutation({
    mutationFn: async ({
      id,
      ...credentials
    }: InventoryQueryTypes["inventory"]["payload"]) => {
      const response = await api.put<
        InventoryQueryTypes["inventory"]["response"]
      >(
        APIEndpoints.inventory.UPDATE_INVENTORY_ITEM(
          auth?.merchant,
          id as string
        ),
        credentials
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

  const deleteInventory = useMutation({
    mutationFn: async (inventory_id: string) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_INVENTORY_ITEM({
          merchant_id: auth?.merchant,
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
    mutationFn: async (cat_id: string) => {
      const response = await api.delete(
        APIEndpoints.inventory.DELETE_CATEGORY({
          merchant_id: auth?.merchant,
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
  const updateCategory = useMutation({
    mutationFn: async ({
      id,
      ...credentials
    }: InventoryQueryTypes["inventoryCategory"]["payload"]) => {
      const response = await api.put<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(
        APIEndpoints.inventory.UPDATE_CATEGORY(auth?.merchant, id as string),
        credentials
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

  const allCategories = useQuery({
    queryKey: ["allCategories"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.inventory.CATEGORY(auth?.merchant)
      );
      return response.data;
    },
    select: (data) => {
      if (data?.categories) {
        return data.categories.map((item: any) => ({
          ...item,
          label: item.name,
        }));
      }
      return []; // Return an empty array if there are no categories
    },
  });

  // const allCategories = useQuery({
  //   queryKey: ["allCategories"],
  //   queryFn: async () => {
  //     const response = await api.get(
  //       APIEndpoints.inventory.CATEGORY(auth?.merchant)
  //     );
  //     return response.data;
  //   },
  //   select: (data) => {
  //     if (data.categories) {
  //       return (
  //         data?.categories?.map((item: any) => ({
  //           ...item,
  //           label: item.name,
  //         })) || []
  //       );
  //     }
  //   },
  // });
  const createCategory = useMutation({
    mutationFn: async (
      credentials: InventoryQueryTypes["inventoryCategory"]["payload"]
    ) => {
      // console.log(auth?.merchant);
      const response = await api.post<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(APIEndpoints.inventory.CREATE_CATEGORY(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: InventoryQueryTypes["inventoryCategory"]["response"]) => {
      notify("Category created successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allInventories"],
      ["allCategories"],
      ["singleMerchantProduct", auth?.merchant],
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
    allCategories,
    updateInventory,
    createCategory,
    updateCategory,
    setInventory_id,
  };
}

export default useInventoryQueries;

export const useGetInventories = (page: number = 1, query: string = "") => {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["allInventories", auth?.merchant, page, query],
    queryFn: async () => {
      const params: any = {
        page,
      };
      if (query) {
        params.query = query;
      }
      const response = await api.get(
        APIEndpoints.inventory.GET_ALL_INVENTORY(auth?.merchant),
        {
          params,
        }
      );
      console.log({ response });
      return response.data;
    },
  });
};
