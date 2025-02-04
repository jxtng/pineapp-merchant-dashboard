import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

const useGetMerchantTaxType = () => {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["merchant tax type", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.taxes.MERCHANT_TAX_TYPE(auth?.merchant)
      );
      return response.data;
    },
  });
};

export const useListMerchantTaxes = (
  taxType?: "VAT" | "Purchase Tax" | "PAYE Tax",
  page = 1,
  limit = "10"
) => {
  const auth: any = useAtomValue(authAtom);
  const { data: taxTypes, isSuccess: isTaxTypesFetched } =
    useGetMerchantTaxType();

  const taxTypeId = taxType
    ? taxTypes?.find((type: any) => type.name === taxType)?._id
    : undefined;

  return useQuery({
    queryKey: ["listMerchantTaxes", auth?.merchant, taxTypeId, page, limit],
    queryFn: async () => {
      const params: any = { page };

      if (limit) params.limit = limit;
      if (taxTypeId) params.taxTypeId = taxTypeId;

      const response = await api.get(
        APIEndpoints.taxes.LIST_MERCHANT_TAXES(auth?.merchant),
        { params }
      );
      return response.data;
    },
    enabled: !taxType || (!!taxTypeId && isTaxTypesFetched),
  });
};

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
      amount: `₦${taxSummary?.data?.summary?.lastMonth ?? 0}`,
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
      status: "paid",
    },
    {
      amount: `₦${taxSummary?.data?.summary?.thisYear ?? 0}`,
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
      status: "pending",
    },
    {
      amount: `₦${taxSummary?.data?.summary?.lastYear ?? 0}`,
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
      status: "pending",
    },
    {
      amount: `₦${taxSummary?.data?.summary?.totalInvoices ?? 0}`,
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
      status: "pending",
    },
    {
      amount: `₦${taxSummary?.data?.summary?.totalPaid ?? 0}`,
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
      status: "pending",
    },
    {
      amount: `₦${taxSummary?.data?.summary?.totalRevenue ?? 0}`,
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
      status: "paid",
    },
  ];

  return { purchaseCardData, taxSummary };
};

export const useMerchantTaxMutations = () => {
  const auth: any = useAtomValue(authAtom);

  const payTax = useMutation({
    mutationFn: async ({ tax_id }: any) => {
      const response = await api.get(
        `${APIEndpoints.superAdmin.MERCHANTS_TAX(auth?.merchant)}/${tax_id}/pay`
      );
      return response.data;
    },
  });

  return { payTax };
};
