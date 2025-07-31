import api from "@/api/axios";
import { APIEndpoints } from "@/api/endpoints";
import { MerchantProductQueries } from "@/api/types";
import {
  NewProductOutput,
  Product,
  ProductCategory,
  ProductQueryParams,
  ProductUpdate,
  UniversalProductCategory,
} from "@/features/products/product.schema";
import { authAtom } from "@/store/authAtoms";
import { notify } from "@/lib/utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import React from "react";
import toast from "react-hot-toast";
import { MetaPagination } from "@/schemas/schema";

export const useProducts = (queryParams: ProductQueryParams = {}) => {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["allProducts", queryParams],
    queryFn: async () => {
      const response = await api.get<{
        products: Product[];
        meta: MetaPagination;
      }>(
        APIEndpoints.products.GET_ALL_PRODUCTS_OF_SINGLE_MERCHANT(
          auth?.merchant,
        ),
        { params: queryParams },
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
};

export const useProductCategoryMutations = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();

  const deleteProductCategory = useMutation({
    mutationFn: async (cat_id: string) => {
      const response = await api.delete(
        APIEndpoints.products.DELETE_CATEGORY({
          merchant_id: auth?.merchant,
          cat_id,
        }),
      );
      return response.data;
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allProductCategories"] });
      toast.success("Product category deleted successfully");
    },
  });

  const deleteProductSubCategory = useMutation({
    mutationFn: async (payload: { cat_id: string; sub_cat_id: string }) => {
      const response = await api.post(
        APIEndpoints.products.DELETE_SUB_CATEGORY({
          merchant_id: auth?.merchant,
          ...payload,
        }),
      );
      return response.data;
    },
    // onError: (error) => {
    //   notify(error.message, { type: "error" });
    // },
    // onSuccess: (data, { cat_id }) => {
    //   queryClient.invalidateQueries({
    //     queryKey: ["allProductCategories", cat_id],
    //   });
    //   notify("Product sub category deleted successfully", { type: "success" });
    // },
  });

  return {
    deleteProductCategory,
    deleteProductSubCategory,
  };
};

export const useProductCategories = () => {
  const auth: any = useAtomValue(authAtom);

  return useQuery<{ categories: ProductCategory[] }>({
    queryKey: ["allProductCategories", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.products.CATEGORY(auth?.merchant),
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
};

export const useProductSubCategories = (categoryId: string) => {
  const auth: any = useAtomValue(authAtom);

  return useQuery<{ categories: ProductCategory[] }>({
    queryKey: ["subCategories", categoryId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.products.GET_SUB_CATEGORIES(auth?.merchant, categoryId),
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant && !!categoryId,
    retry: false,
  });
};

function useProductMutations() {
  const queryClient = useQueryClient();
  const auth: any = useAtomValue(authAtom);

  const singleMerchantProduct = useMutation({
    mutationFn: async (_id: string) => {
      const response = await api.get(
        APIEndpoints.products.GET_SINGLE_MERCHANT_PRODUCT({
          merchant_id: auth?.merchant,
          product_id: _id,
        }),
      );
      return response.data;
    },
  });

  const createNewProduct = useMutation({
    mutationFn: async (credentials: NewProductOutput) => {
      const response = await api.post<
        MerchantProductQueries["product"]["response"]
      >(APIEndpoints.products.CREATE_NEW_PRODUCTS(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["product"]["response"]) => {
      notify(data.message || "Product added successfully", { type: "success" });
      invalidateQueries();
    },
  });

  const _uploadBulkProducts = useMutation({
    mutationFn: async function uploadBulkProductsMutationFn(file: File) {
      const formData = new FormData();
      formData.append("file", file, "bulk-product.csv");
      const response = await api.post(
        APIEndpoints.products.CREATE_BULK_PRODUCTS(auth?.merchant),
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      return response.data;
    },
    onSuccess: () => {
      invalidateQueries();
    },
  });

  const uploadBulkProducts = {
    ..._uploadBulkProducts,
    mutateWithToast: async (
      ...args: Parameters<typeof _uploadBulkProducts.mutate>
    ) => {
      const promise = _uploadBulkProducts.mutateAsync(...args);
      toast.promise(promise, {
        loading: "Uploading products...",
        success: (data) =>
          data?.message || "Bulk products uploaded successfully",
        error: (error) => error.message || "Error uploading bulk products",
      });
    },
  };

  const updateProduct = useMutation({
    mutationFn: async ({ id, ...credentials }: ProductUpdate) => {
      const response = await api.put<
        MerchantProductQueries["product"]["response"]
      >(
        APIEndpoints.products.UPDATE_PRODUCT_OF_A_MERCHANT(
          auth?.merchant,
          id as string,
        ),
        credentials,
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["product"]["response"]) => {
      notify("Product updated Successfully", { type: "success" });
      invalidateQueries();
    },
  });

  const deleteProduct = useMutation({
    mutationFn: async (product_id: string) => {
      const response = await api.delete(
        APIEndpoints.products.DELETE_SINGLE_MERCHANT_PRODUCT({
          merchant_id: auth?.merchant,
          product_id,
        }),
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      invalidateQueries();
      notify("Product deleted successfully", { type: "success" });
    },
  });

  const newProductCategory = useMutation({
    mutationFn: async (
      credentials: MerchantProductQueries["category"]["payload"],
    ) => {
      const response = await api.post<
        MerchantProductQueries["category"]["response"]
      >(APIEndpoints.products.CREATE_CATEGORY(auth?.merchant), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["category"]["response"]) => {
      notify("Category added successfully", { type: "success" });
      invalidateQueries();
    },
  });
  const deleteCategory = useMutation({
    mutationFn: async (cat_id: string) => {
      const response = await api.delete(
        APIEndpoints.products.DELETE_CATEGORY({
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
      notify("Product category deleted successfully", { type: "success" });
    },
  });

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allProducts"],
      ["singleMerchantProduct", auth?.merchant],
      ["allProductCategories", auth?.merchant],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    singleMerchantProduct,
    createNewProduct,
    updateProduct,
    deleteProduct,
    deleteCategory,
    newProductCategory,
    uploadBulkProducts,
  };
}

export default useProductMutations;

export const useGetUniversalCategories = () => {
  return useQuery({
    queryKey: ["universalCategories"],
    queryFn: async () => {
      const response = await api.get<{ categories: UniversalProductCategory }>(
        APIEndpoints.products.UNIVERSAL_CATEGORIES,
      );
      return response.data;
    },
  });
};
