import api from "@/api/axios";
import { InventoryQueryTypes } from "@/api/types";
import { authAtom } from "@/store/authAtoms";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import {
  Inventory,
  InventoryCategory,
  InventoryFilters,
  InventoryMeta,
  NewInventory,
  NewInventoryCategory,
  TransferInventory,
} from "@/features/inventories/inventory.schema";
import { RestockInventory } from "./inventory.schema";
import { MetaPagination } from "@/schemas/schema";

/** Normalizes inventory inconsistency that is coming from the server/backend */
function normalizeInventory(_inventory: Inventory) {
  const inventory = _inventory as Inventory & {
    price: number;
  };

  return {
    ...inventory,
    cost_price: inventory.cost_price || inventory.price,
    expected_revenue:
      inventory.expected_revenue ?? inventory.inventory * inventory.cost_price,
  };
}

export function useInventoryCategories() {
  const auth = useAtomValue(authAtom);
  const merchantId = auth?.merchant;

  return useQuery({
    queryKey: ["allInventoryCategories", merchantId],
    queryFn: async () => {
      const response = await api.get<{ categories: InventoryCategory[] }>(
        `/merchants/${merchantId}/inventory/category`,
      );
      return response.data.categories;
    },
    enabled: !!merchantId,
    retry: false,
  });
}

export function useInventorySummary() {
  const auth = useAtomValue(authAtom);
  const merchantId = auth?.merchant;

  return useQuery({
    queryKey: ["inventorySummary", merchantId],
    queryFn: async () => {
      const response = await api.get(
        `/merchants/${merchantId}/inventory/summary`,
      );
      return response.data;
    },
    enabled: !!merchantId,
    retry: false,
  });
}

export function useInventoryCategoryMutations() {
  const auth = useAtomValue(authAtom);
  const merchantId = auth?.merchant;
  const queryClient = useQueryClient();

  const createInventoryCategory = useMutation({
    mutationFn: async (credentials: NewInventoryCategory) => {
      const response = await api.post<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(`/merchants/${merchantId}/inventory/category`, credentials);
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success("Category created successfully!");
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
      >(`/merchants/${merchantId}/inventory/category/${_id}`, credentials);
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["allInventoryCategories"] });
    },
  });

  return {
    createInventoryCategory,
    updateInventoryCategory,
  };
}

export function useInventory(inventoryId: string) {
  const auth = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["singlInventory", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        `/merchants/${auth?.merchant}/inventory/${inventoryId}`,
      );
      return response.data;
    },
    select: (data) => ({
      ...data,
    }),
    enabled: !!auth?.merchant && !!inventoryId,
    retry: false,
  });
}

export const useInventories = (params?: InventoryFilters) => {
  const auth = useAtomValue(authAtom);
  type APIResponseData = {
    inventory: Inventory[];
    meta: MetaPagination;
  };

  return useQuery({
    queryKey: ["allInventories", auth?.merchant, params],
    queryFn: async () => {
      const response = await api.get<APIResponseData>(
        `/merchants/${auth?.merchant}/inventory`,
        { params },
      );
      return response.data;
    },
    select: (data): APIResponseData => ({
      ...data,
      inventory: data.inventory.map(normalizeInventory),
    }),
    enabled: !!auth?.merchant,
  });
};

export function useInventoryMutations() {
  const queryClient = useQueryClient();
  const auth = useAtomValue(authAtom);
  const merchantId = auth?.merchant ?? "";

  const createNewInventory = useMutation({
    mutationFn: async (credentials: NewInventory) => {
      const response = await api.post<
        InventoryQueryTypes["inventory"]["response"]
      >(`/merchants/${merchantId}/inventory`, credentials);
      return response.data;
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success("Inventory created successfully!");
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
      >(`/merchants/${merchantId}/inventory/${_id}`, credentials);
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      toast.success(data.message || "Product updated successfully");
      invalidateQueries();
    },
  });

  const deleteInventory = useMutation({
    mutationFn: async (inventory_id: string) => {
      const response = await api.delete(
        `/merchants/${merchantId}/inventory/${inventory_id}`,
      );
      return response.data;
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      invalidateQueries();
      toast.success("inventory deleted successfully");
    },
  });

  const deleteCategory = useMutation({
    mutationFn: async (cat_id: string) => {
      const response = await api.delete(
        `/merchants/${merchantId}/inventory/category/${cat_id}`,
      );
      return response.data;
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      invalidateQueries();
      toast.success("inventory deleted successfully");
    },
  });

  const updateCategory = useMutation({
    mutationFn: async ({
      id,
      ...credentials
    }: InventoryQueryTypes["inventoryCategory"]["payload"]) => {
      const response = await api.put<
        InventoryQueryTypes["inventoryCategory"]["response"]
      >(`/merchants/${merchantId}/inventory/category/${id}`, credentials);
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      toast.success(data.message);
      invalidateQueries();
    },
  });

  const transferInventory = useMutation({
    mutationFn: async (credentials: TransferInventory) => {
      const response = await api.post(
        `merchants/${merchantId}/warehouse/transfer`,
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      toast.success(data.message);
      invalidateQueries();
    },
  });

  const restockInventory = useMutation({
    mutationFn: async (credentials: RestockInventory) => {
      const response = await api.post(
        `/merchants/${merchantId}/warehouse/restock`,
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: (data: InventoryQueryTypes["inventory"]["response"]) => {
      toast.success(data.message);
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
    createNewInventory,
    deleteInventory,
    deleteCategory,
    updateInventory,
    updateCategory,
    transferInventory,
    restockInventory,
  };
}
