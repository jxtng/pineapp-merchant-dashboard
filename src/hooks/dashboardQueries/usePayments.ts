import api from "@/src/api/axios";
import { useQuery } from "@tanstack/react-query";
import { APIEndpoints } from "@/src/api/endpoints";

import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";

export const useGetWalletFundingHistory = ({
  page = 1,
  limit = 10,
}: {
  page?: number;
  limit?: number;
}) => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["walletFundingHistory", auth?.merchant, page, limit],
    queryFn: async () => {
      const params: any = {
        page,
        limit,
      };

      const response = await api.get(
        APIEndpoints.payments.WALLET_FUNDING_HISTORY,
        { params }
      );
      return response.data.transactions;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant,
    retry: false,
  });
};
