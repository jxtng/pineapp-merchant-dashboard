import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { staffPerformanceSchema } from "@/src/utils/schemas";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { InferType } from "yup";

export const useStaffPerformance = () => {
  const queryClient = useQueryClient();
  const auth = useAtomValue<any>(authAtom);

  const createReview = useMutation({
    mutationFn: async (
      credentials: InferType<typeof staffPerformanceSchema>
    ): Promise<any> => {
      return api.post(
        APIEndpoints.staffPerformance.REVIEW(auth?.merchant),
        credentials
      );
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allStaffPerformance"] });
    },
  });

  const updateReview = useMutation({
    mutationFn: async (
      credentials: InferType<typeof staffPerformanceSchema> & { id: string }
    ): Promise<any> => {
      return api.put(
        APIEndpoints.staffPerformance.SINGLE_REVIEW(
          auth?.merchant,
          credentials.id
        ),
        credentials
      );
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allStaffPerformance"] });
    },
  });

  const deleteReview = useMutation({
    mutationFn: async (staff_id: string): Promise<any> => {
      return api.delete(
        APIEndpoints.staffPerformance.SINGLE_REVIEW(auth?.merchant, staff_id)
      );
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allStaffPerformance"] });
    },
  });

  const getAllReview = useQuery({
    queryKey: ["allStaffPerformance"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.staffPerformance.REVIEW(auth?.merchant)
      );
      return response.data;
    },
  });

  return {
    getAllReview,
    createReview,
    updateReview,
    deleteReview,
  };
};

export const useSingleStaffPerformance = (staff_id: string) => {
  const queryClient = useQueryClient();
  const auth = useAtomValue<any>(authAtom);

  const getReview = useQuery({
    queryKey: ["staffPerformance", staff_id],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.staffPerformance.SINGLE_REVIEW(auth?.merchant, staff_id)
      );
      return response.data;
    },
  });

  return { getReview };
};
