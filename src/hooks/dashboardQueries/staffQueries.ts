import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { StaffQuerries } from "@/src/api/types";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

function useStaff() {
  const [staffId, setStaffId] = React.useState("");

  const queryClient = useQueryClient();

  const allStaff = useQuery({
    queryKey: ["allStaff"],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.merchantStaff.GET_ALL_STAFF);
      return response.data;
    },
  });

  const staffHistory = useQuery({
    queryKey: ["staffHistory", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_SHIFT_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });

  const staffAttendance = useQuery({
    queryKey: ["staffAttendance", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_ATTENDANCE_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });

  const staffPaymentHistory = useQuery({
    queryKey: ["staffPaymentHistory", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_PAYMENT_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });


  const createStaff = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["createStaff"]["payload"]
    ) => {
      const response = await api.post<StaffQuerries["createStaff"]["response"]>(
        APIEndpoints.merchantStaff.CREATE_STAFF,
        credentials
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["createStaff"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const recordStaffAttendance = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["recordStaffAttendance"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["recordStaffAttendance"]["response"]
      >(APIEndpoints.merchantStaff.UPDATE_STAFF_ATTENDANCE, credentials);
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["recordStaffAttendance"]["response"]) => {
      notify(data.message, { type: "success" });
      invalidateQueries();
    },
  });

  const staffLeaveStatus = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["staffLeaveStatus"]["payload"]
    ) => {
      const response = await api.post<
        StaffQuerries["staffLeaveStatus"]["response"]
      >(APIEndpoints.merchantStaff.UPDATE_STAFF_LEAVE_STATUS, credentials);
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["staffLeaveStatus"]["response"]) => {
      notify(data.data, { type: "success" });
      invalidateQueries();
    },
  });

  const staffActiveStatus = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["staffActiveStatus"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["staffActiveStatus"]["response"]
      >(APIEndpoints.merchantStaff.UPDATE_ACTIVE_STATUS, credentials);
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["staffActiveStatus"]["response"]) => {
      notify(data.data, { type: "success" });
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
        APIEndpoints.merchantStaff.UPDATE_STAFF_PAYMENT,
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

  

  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["allStaff"],
      ["singleStaff", staffId],
      ["staffHistory", staffId],
      ["staffAttendance", staffId],
      ["staffPaymentHistory", staffId],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    allStaff,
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
  };
}

export default useStaff;

export const useSingleStaff = (staffId: string) => {
  const singleStaff = useQuery({
    queryKey: ["singleStaff", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.GET_SINGLE_STAFF(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });
  return { singleStaff };
};
