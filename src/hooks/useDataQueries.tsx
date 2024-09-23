import { useMutation, useQuery } from "@tanstack/react-query";
import api from "../api/axios";
import { APIEndpoints } from "../api/endpoints";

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
      return await api.get(url);
    } catch (error) {
      
      throw error;
    }
  };

  const bankDetails = useMutation({
    mutationFn: fetchBankDetails,
  });

  const {
    data: bankList,
    isLoading: isBankListLoading,
    isError: isBankListError,
  } = useQuery({
    queryKey: ["bankList"],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.auth.BANK_LIST);

      return response.data;
    },
  });

  const {
    data: merchantCategoryList,
    isLoading: isMerchantCategoryListLoading,
    isError: isMerchantCategoryListError,
  } = useQuery({
    queryKey: ["merchantCategoryList"],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.auth.MERCHANT_CATEGORY);
      return response.data;
    },
  });

  return {
    bankDetails,
    bankList,
    isBankListLoading,
    isBankListError,
    merchantCategoryList,
    isMerchantCategoryListLoading,
    isMerchantCategoryListError,
  };
};
