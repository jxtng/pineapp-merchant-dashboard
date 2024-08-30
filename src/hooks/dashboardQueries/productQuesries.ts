import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { MerchantProductQueries } from "@/src/api/types";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
function useProductQuesries() {
  const [merchant_id, setMerchant_id] = React.useState("");
  const [product_id, setProduct_id] = React.useState("");
  const queryClient = useQueryClient();

  const allProducts = useQuery({
    queryKey: ["allProducts"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.products.GET_ALL_PRODUCTS_OF_SINGLE_MERCHANT(merchant_id)
      );
      return response.data;
    },
  });

  const singleMerchantProduct = useQuery({
    queryKey: ["singleMerchantProduct", merchant_id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.products.GET_SINGLE_MERCHANT_PRODUCT({
          merchant_id,
          product_id,
        })
      );
      return response.data;
    },
    enabled: !!merchant_id,
  });

  const createNewProduct = useMutation({
    mutationFn: async (
      credentials: MerchantProductQueries["product"]["payload"]
    ) => {
      const response = await api.post<
        MerchantProductQueries["product"]["response"]
      >(APIEndpoints.products.CREATE_NEW_PRODUCTS(merchant_id), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["product"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const updateProduct = useMutation({
    mutationFn: async (
      credentials: MerchantProductQueries["product"]["payload"]
    ) => {
      const response = await api.put<
        MerchantProductQueries["product"]["response"]
      >(
        APIEndpoints.products.UPDATE_PRODUCT_OF_A_MERCHANT(merchant_id),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["product"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const deleteProduct = useMutation({
    mutationFn: async ({
      merchant_id,
      product_id,
    }: {
      merchant_id: string;
      product_id: string;
    }) => {
      const response = await api.delete(
        APIEndpoints.products.DELETE_SINGLE_MERCHANT_PRODUCT({
          merchant_id,
          product_id,
        })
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
      credentials: MerchantProductQueries["category"]["payload"]
    ) => {
      const response = await api.post<
        MerchantProductQueries["category"]["response"]
      >(APIEndpoints.products.CREATE_CATEGORY(merchant_id), credentials);
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: MerchantProductQueries["category"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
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
        APIEndpoints.products.DELETE_CATEGORY({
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
      notify("Product deleted successfully", { type: "success" });
    },
  });
  const categories = useQuery({
    queryKey: ["allCategories", merchant_id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.products.CATEGORY(merchant_id)
      );
      return response.data;
    },
  });

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allProducts"],
      ["singleMerchantProduct", merchant_id],
      ["allCategories", merchant_id],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };
  return {
    allProducts,
    singleMerchantProduct,
    createNewProduct,
    updateProduct,
    categories,
    deleteProduct,
    deleteCategory,
    newProductCategory,
    setMerchant_id,
    setProduct_id,
  };
}

export default useProductQuesries;
