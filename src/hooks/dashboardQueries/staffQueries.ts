import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { StaffQuerries } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import React from "react";

function useStaff() {
  const [staffId, setStaffId] = React.useState("");
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  const staffHistory = useQuery({
    queryKey: ["staffHistory", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_SHIFT_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!staffId,
    retry: false,
  });
  const staffAttendance = useQuery({
    queryKey: ["staffAttendance", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_ATTENDANCE_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!staffId,
    retry: false,
  });
  const staffPaymentHistory = useQuery({
    queryKey: ["staffPaymentHistory", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_PAYMENT_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!auth?.isAuthenticated && !!staffId,
    retry: false,
  });

  const createStaff = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["createStaff"]["payload"]
    ) => {
      const response = await api.post<StaffQuerries["createStaff"]["response"]>(
        APIEndpoints.merchantStaff.STAFF(auth?.merchant),
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Staff Created Successfully", { type: "success" });
      invalidateQueries();
    },
  });
  const recordStaffAttendance = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["recordStaffAttendance"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["recordStaffAttendance"]["response"]
      >(
        APIEndpoints.merchantStaff.UPDATE_STAFF_ATTENDANCE(
          credentials?.staffId,
          auth?.merchant,
          credentials.attendance_id
        ),
        { status: credentials.status }
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["recordStaffAttendance"]["response"]) => {
      notify("Attendance recorded successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  const staffLeaveStatus = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["staffLeaveStatus"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["staffLeaveStatus"]["response"]
      >(
        APIEndpoints.merchantStaff.UPDATE_STAFF_LEAVE_STATUS(
          credentials?.staffId,
          auth?.merchant
        ),
        { isOnLeave: credentials.isOnLeave }
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Leave status updated successfully", { type: "success" });
      invalidateQueries();
    },
  });

  const staffActiveStatus = useMutation({
    mutationFn: async (payload: any) => {
      const response = await api.put<
        StaffQuerries["staffActiveStatus"]["response"]
      >(
        APIEndpoints.merchantStaff.UPDATE_ACTIVE_STATUS(
          payload.staffId,
          auth?.merchant
        ),
        { isActive: payload.isActive }
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["staffActiveStatus"]["response"]) => {
      notify("Status Updated successfully", { type: "success" });
      invalidateQueries();
    },
  });

  const updateStaffSalary = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["updateStaffSalary"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["updateStaffSalary"]["response"]
      >(APIEndpoints.merchantStaff.UPDATE_STAFF_SALARY, credentials);
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["updateStaffSalary"]["response"]) => {
      notify(data.data, { type: "success" });
      invalidateQueries();
    },
  });

  const payStaff = useMutation({
    mutationFn: async (credentials: StaffQuerries["payStaff"]["payload"]) => {
      const response = await api.put<StaffQuerries["payStaff"]["response"]>(
        APIEndpoints.merchantStaff.UPDATE_STAFF_PAYMENT(
          credentials?.staffId,
          auth?.merchant
        ),
        credentials
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["payStaff"]["response"]) => {
      notify(data.data, { type: "success" });
      invalidateQueries();
    },
  });

  const createStaffShift = useMutation({
    mutationFn: async (credentials: StaffQuerries["staffShift"]["payload"]) => {
      const response = await api.post<StaffQuerries["staffShift"]["response"]>(
        APIEndpoints.merchantStaff.ASSIGN_SHIFT,
        credentials
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["staffShift"]["response"]) => {
      notify(data.data, { type: "success" });
      invalidateQueries();
    },
  });

  const updateStaffDetails = useMutation({
    mutationFn: async ({ staff_id, ...payload }: any): Promise<any> => {
      const response = await api.patch<any>(
        APIEndpoints.merchantStaff.GET_SINGLE_STAFF(staff_id, auth?.merchant),
        payload
      );
      return response?.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["createStaff"]["response"]) => {
      notify("details updated successfully", { type: "success" });
      invalidateQueries();
    },
  });

  const deleteStaff = useMutation({
    mutationFn: async (staff_id: string) => {
      const response = await api.delete<
        StaffQuerries["createStaff"]["response"]
      >(APIEndpoints.merchantStaff.GET_SINGLE_STAFF(staff_id, auth?.merchant));
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["createStaff"]["response"]) => {
      notify("Record deleted successfully!", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allStaff"] });
    },
  });

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allStaff"],
      ["singleStaff"],
      ["staffHistory"],
      ["staffAttendance"],
      ["staffPaymentHistory"],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    staffHistory,
    staffAttendance,
    staffPaymentHistory,
    createStaff,
    recordStaffAttendance,
    staffLeaveStatus,
    staffActiveStatus,
    updateStaffSalary,
    payStaff,
    createStaffShift,
    setStaffId,
    updateStaffDetails,
    deleteStaff,
  };
}

export default useStaff;

export const useGetStaff = (page: number = 1, query: string = "") => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["allStaff", auth?.merchant, page, query],
    queryFn: async () => {
      const params: any = {
        page,
      };
      if (query) {
        params.query = query;
      }
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF(auth?.merchant),
        {
          params,
        }
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useSingleStaff = (staffId: string) => {
  const auth: any = useAtomValue(authAtom);
  const singleStaff = useQuery({
    queryKey: ["singleStaff", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.GET_SINGLE_STAFF(staffId, auth?.merchant)
      );
      return response.data;
    },
    enabled: !!staffId,
  });
  return { singleStaff };
};
