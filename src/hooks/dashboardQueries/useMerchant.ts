import api from "@/src/api/axios";
import { authAtom } from "@/src/store/authAtoms";
import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

export const useGetMerchantDetails = () => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["merchant", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(`/merchants/${auth?.merchant}/`);
      return response.data;
    },
    staleTime: Infinity,
    enabled: !!auth?.isAuthenticated && !!auth?.merchant, // Only run when authenticated and merchant ID exists
    retry: false, // Don't retry on failed requests
  });
};

export const useStatesAndLgas = () => {
  return useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await api.get("/logistics/nigerian-states-and-lgas");
      console.log(response.data);
      return response.data;
    },
    staleTime: Infinity,
  });
};
