import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

export const useListMerchantTaxes = () => {
  const auth: any = useAtomValue(authAtom);
  return useMutation({
    mutationFn: async (merchant_id: string) => {
      const response = await api.get(
        APIEndpoints.taxes.LIST_MERCHANT_TAXES(auth.merchant_id)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: any) => {
      notify(data.message, { type: "success" });
    },
  });
};

export const useTaxSummary = () => {
  const queryClient = useQueryClient();
  const auth: any = useAtomValue(authAtom);
  return useMutation({
    mutationFn: async () => {
      const response = await api.get(
        APIEndpoints.taxes.MERCHANT_TAX_SUMMARY(auth.merchant_id)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: any) => {
      notify(data.message, { type: "success" });
    },
  });
};

export const useTaxDetails = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials: any) => {
      const merchant_id = auth.merchant_id;
      const tax_id = credentials.tax_id;
      const response = await api.get(
        APIEndpoints.taxes.TAX_DETAILS(merchant_id, tax_id)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: any) => {
      notify(data.message, { type: "success" });
    },
  });
};
export const usePayTax = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials: any) => {
      const merchant_id = auth.merchant_id;
      const tax_id = credentials.tax_id;
      const response = await api.get(
        APIEndpoints.taxes.PAY_TAX(merchant_id, tax_id)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: any) => {
      notify(data.message, { type: "success" });
    },
  });
};
