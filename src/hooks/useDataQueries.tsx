import { useMutation, useQuery } from "@tanstack/react-query";
import api from "../api/axios";
import { APIEndpoints } from "../api/endpoints";
import { notify } from "../utils/function";

export const useDataQueries = () => {
  const fetchBankDetails = async ({
    account_number,
    bank_code,
  }: {
    account_number: string;
    bank_code: string;
  }) => {
    const url = APIEndpoints.auth.BANK_DETAILS(
      bank_code,
      account_number.toString()
    );
    try {
      const response = await api.get(url);
      if (!response?.data?.account?.accountName) {
        throw new Error("No account details found");
      }
      return response;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch bank details"
      );
    }
  };

  const bankDetails = useMutation({
    mutationFn: fetchBankDetails,
  });

  const {
    data: bankList,
    isLoading: isBankListLoading,
    isError: isBankListError,
    error: bankListError,
  } = useQuery({
    queryKey: ["bankList"],
    queryFn: async () => {
      try {
        const response = await api.get(APIEndpoints.auth.BANK_LIST);
        if (!response?.data?.banks?.length) {
          notify("No bank list available", { type: "error" });
          throw new Error("No bank list available");
        }
        return response.data;
      } catch (error: any) {
        notify(error.response?.data?.message || "Failed to fetch bank list", {
          type: "error",
        });
        throw error;
      }
    },
  });

  const {
    data: merchantCategoryList,
    isLoading: isMerchantCategoryListLoading,
    isError: isMerchantCategoryListError,
    error: merchantCategoryError,
  } = useQuery({
    queryKey: ["merchantCategoryList"],
    queryFn: async () => {
      try {
        const response = await api.get(APIEndpoints.auth.MERCHANT_CATEGORY);
        if (!response?.data?.categories?.length) {
          notify("No merchant categories available", { type: "error" });
          throw new Error("No merchant categories available");
        }
        return response.data;
      } catch (error: any) {
        notify(
          error.response?.data?.message ||
            "Failed to fetch merchant categories",
          { type: "error" }
        );
        throw error;
      }
    },
  });

  return {
    bankDetails,
    bankList,
    isBankListLoading,
    isBankListError,
    bankListError,
    merchantCategoryList,
    isMerchantCategoryListLoading,
    isMerchantCategoryListError,
    merchantCategoryError,
  };
};
