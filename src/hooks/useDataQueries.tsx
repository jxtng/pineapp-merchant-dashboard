import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { APIEndpoints } from '../api/endpoints';

export const useDataQueries = () => {
  const fetchBankDetails = ({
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
    console.log({ url });

    return api.get(url).catch((error) => {
      // console.error("API error:", error.response?.data || error.message);
      throw error;
    });
  };

  const bankDetails = useMutation({
    mutationFn: fetchBankDetails,
  });

  const {
    data: bankList,
    isLoading: isBankListLoading,
    isError: isBankListError,
  } = useQuery({
    queryKey: ['bankList'],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.auth.BANK_LIST);
      // console.log("Bank List Response:", response.data);
      return response.data;
    },
  });

  const {
    data: merchantCategoryList,
    isLoading: isMerchantCategoryListLoading,
    isError: isMerchantCategoryListError,
  } = useQuery({
    queryKey: ['merchantCategoryList'],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.auth.MERCHANT_CATEGORY);
      // console.log("Merchant Category List Response:", response.data);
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
