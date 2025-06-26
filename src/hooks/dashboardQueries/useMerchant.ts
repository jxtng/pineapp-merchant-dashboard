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
  return useQuery<{ [key: string]: string[] }>({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await api.get("/logistics/nigerian-states-and-lgas");
      const statesArray = response.data.statesAndLgas;
      const statesAsObject = statesArray?.reduce(
        (
          acc: Record<string, string[]>,
          state: { state: string; lgas: string[] }
        ) => {
          acc[state.state] = state.lgas;
          return acc;
        },
        {} as Record<string, string[]>
      );
      return statesAsObject;
    },
    staleTime: Infinity,
  });
};
