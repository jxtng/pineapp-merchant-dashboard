import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { notify } from "@/src/utils/function";
import { useState } from "react";

export type SubCategory = {
  _id: string;
  name: string;
  parentCategory: string;
  for: string;
  icon: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type CreateSubCategoryPayload = {
  name: string;
  icon?: string;
};

function useSubCategoryQueries(parentCategoryId?: string) {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();

  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: ["subcategories"] });
    queryClient.invalidateQueries({ queryKey: ["products"] });
  };
  // Fetch subcategories for a specific parent category
  const getSubCategories = useQuery({
    queryKey: ["subcategories", auth?.merchant, parentCategoryId],
    queryFn: async () => {
      if (!parentCategoryId) return { data: [] };

      const response = await api.get(
        APIEndpoints.products.GET_SUB_CATEGORIES(
          auth?.merchant,
          parentCategoryId
        )
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant && !!parentCategoryId,
    retry: false,
  });
  // Create a new subcategory
  const createSubCategory = useMutation({
    mutationFn: async ({ name, icon }: CreateSubCategoryPayload) => {
      if (!parentCategoryId) {
        throw new Error("Parent category ID is required");
      }
      const response = await api.post(
        APIEndpoints.products.CREATE_SUB_CATEGORY(
          auth?.merchant,
          parentCategoryId
        ),
        { name, icon }
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(
        `Failed to create subcategory: ${error.message || "Unknown error"}`,
        { type: "error" }
      );
    },
    onSuccess: (data) => {
      notify(
        `Subcategory "${
          data?.data?.name || "New subcategory"
        }" added successfully`,
        { type: "success" }
      );
      invalidateQueries();
    },
  });

  return {
    getSubCategories,
    createSubCategory,
  };
}

export default useSubCategoryQueries;
