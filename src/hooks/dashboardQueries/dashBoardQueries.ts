import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
export const dayLabels = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];
const useDashBoardQueries = () => {
  const auth: any = useAtomValue(authAtom);
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["merchant_dashboard"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.dashBoard.MERCHANT_DASHBOARD(auth?.merchant)
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!auth?.merchant, // Only run when authenticated and merchant ID exists
    retry: false, // Don't retry on failed requests
  });
  // console.log(" check here ", data)

  const statsValues = [
    {
      amount: data?.summary?.revenue,
      date: "20 June 2024",
      tag: "Revenue Generated",
      uData: [2, 9, 3, 6, 3, 4, 2],
      xLabels: dayLabels,
      label: "Total Revenue",
    },
    {
      amount: data?.summary?.invoices_count,
      date: "June 17th - June 23rd",
      tag: "Total Invoices",
      uData: [2, 3, 4, 4, 3, 5, 2],
      xLabels: dayLabels,
      label: "Invoice Count",
    },
    {
      amount: data?.summary?.outstanding_payments,
      date: "June 2024",
      tag: "Outstanding Payments Card",
      uData: [2, 3, 8, 4, 2, 5, 7],
      xLabels: dayLabels,
      label: "Due Payments",
    },
    {
      amount: data?.summary?.taxes_due,
      date: "June 17th - June 23rd",
      tag: "Tax Due Summary Card",
      uData: [2, 3, 4, 4, 3, 5, 2],
      xLabels: dayLabels,
      label: "Tax Due",
    },
    {
      amount: data?.summary?.expenses,
      date: "June 2024",
      tag: "Total Expenses",
      uData: [2, 3, 8, 4, 2, 5, 7],
      xLabels: dayLabels,
      label: "Expenses",
    },
  ];

  return { statsValues, data, isLoading, isFetching };
};

export default useDashBoardQueries;

export const useGetProfile = () => {
  const auth = useAtomValue<any>(authAtom);
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await api.get(`/users/me`);
      return response.data;
    },
    staleTime: 0,
    refetchInterval: 0,
    enabled: !!auth?.isAuthenticated, // Only run when authenticated
    retry: false, // Don't retry on failed requests
  });
};
