import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

export type InvoiceTabs = "invoice" | "receipt" | "onlineTransaction";

export const invoiceTabMap: Record<InvoiceTabs, string> = {
  invoice: "Invoice",
  receipt: "Receipt",
  onlineTransaction: "Online Transaction",
};

const invoiceTypeMap: Record<InvoiceTabs, string> = {
  invoice: "INVOICE",
  receipt: "RECEIPT",
  onlineTransaction: "THIRD_PARTY",
};

export const useGetInvoices = (
  page: number = 1,
  query: string = "",
  type: InvoiceTabs = "invoice"
) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["invoices", auth?.merchant, page, query, type],
    queryFn: async () => {
      const params: any = {
        page,
        type: invoiceTypeMap[type],
      };
      if (query) {
        params.query = query;
      }
      const response = await api.get(
        APIEndpoints.order.GET_ALL_INVOICES(auth?.merchant),
        { params }
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
};

export const useGetInvoiceSummary = (type: InvoiceTabs = "invoice") => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["invoice summary", auth?.merchant, type],
    queryFn: async () => {
      const params = { type: invoiceTypeMap[type] };
      const response = await api.get(
        APIEndpoints.order.GET_INVOICE_SUMMARY(auth?.merchant),
        { params }
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
};
