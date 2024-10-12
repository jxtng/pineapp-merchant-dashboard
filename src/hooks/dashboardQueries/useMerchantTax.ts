import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
export const useGetMerchantTax = (page: number = 1, query: string = "") => {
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
        APIEndpoints.superAdmin.MERCHANTS_TAX(auth?.merchant),
        { params }
      );
      return response.data;
    },
  });
};

export const useGetMerchantTaxSummary = () => {
  const auth: any = useAtomValue(authAtom);

  const taxSummary = useQuery({
    queryKey: ["merchant tax summary", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.superAdmin.MERCHANT_TAX_SUMMARY(auth?.merchant)
      );
      return response.data;
    },
  });
  const purchaseCardData = [
    {
      amount: taxSummary?.data?.summary?.lastMonth ?? 0,
      date: "20 June 2024",
      tag: "Last Month",
      uData: [2, 9, 3, 6, 3, 4, 2],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    {
      amount: taxSummary?.data?.summary?.thisYear ?? 0,
      date: "June 17th - June 23rd",
      tag: "This Year",
      uData: [2, 3, 4, 4, 3, 5, 2],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    {
      amount: taxSummary?.data?.summary?.lastYear ?? 0,
      date: "June 2024",
      tag: "Last Year",
      uData: [2, 3, 8, 4, 2, 5, 7],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    {
      amount: taxSummary?.data?.summary?.totalInvoices ?? 0,
      date: "20 June 2024",
      tag: "Total Invoices",
      uData: [2, 9, 3, 6, 3, 4, 2],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    {
      amount: taxSummary?.data?.summary?.totalPaid ?? 0,
      date: "June 17th - June 23rd",
      tag: "Total Paid",
      uData: [2, 3, 4, 4, 3, 5, 2],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    {
      amount: taxSummary?.data?.summary?.totalRevenue ?? 0,
      date: "June 2024",
      tag: "Total Revenue",
      uData: [2, 3, 8, 4, 2, 5, 7],
      xLabels: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
  ];

  return { purchaseCardData, taxSummary };
};

// Mechant dashboard purchase tax api //
export const useListMerchantTaxes = () => {
  const auth: any = useAtomValue(authAtom);
  return useMutation({
    mutationFn: async () => {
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
