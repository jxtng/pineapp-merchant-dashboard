import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { StaffQuerries } from "@/src/api/types";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
function useStaff() {
  const [staffId, setStaffId] = React.useState("");

  const queryClient = useQueryClient();

  const {
    data: allStaff,
    isLoading: allStaffLoading,
    isError: allStaffError,
  } = useQuery({
    queryKey: ["allStaff"],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.merchantStaff.GET_ALL_STAFF);
      return response.data;
    },
  });

  const {
    data: staffHistory,
    isLoading: staffHistoryLoading,
    isError: staffHistoryError,
  } = useQuery({
    queryKey: ["staffHistory", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_SHIFT_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });
  const {
    data: staffAttendance,
    isLoading: staffAttendanceLoading,
    isError: staffAttendanceError,
  } = useQuery({
    queryKey: ["staffAttendance", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.STAFF_ATTENDANCE_HISTORY(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  });
  const {
    data: staffPaymentHistory,
    isLoading: staffPaymentHistoryLoading,
    isError: staffPaymentHistoryError,
  } = useQuery({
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
    },
  });
  const recordStaffAttendace = useMutation({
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
    },
  });
  const staffActiveStatus = useMutation({
    mutationFn: async (
      credentials: StaffQuerries["staffActiveStatus"]["payload"]
    ) => {
      const response = await api.put<
        StaffQuerries["staffLeaveStatus"]["response"]
      >(APIEndpoints.merchantStaff.UPDATE_ACTIVE_STATUS, credentials);
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: StaffQuerries["staffLeaveStatus"]["response"]) => {
      notify(data.data, { type: "success" });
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
    },
  });

  return {
    allStaff,
    allStaffError,
    allStaffLoading,

    staffHistory,
    staffHistoryLoading,
    staffHistoryError,
    staffAttendance,
    staffAttendanceError,
    staffAttendanceLoading,
    staffPaymentHistory,
    staffPaymentHistoryLoading,
    staffPaymentHistoryError,
    createStaff,
    recordStaffAttendace,
    staffLeaveStatus,
    staffActiveStatus,
    updateStaffSalary,
    payStaff,
    createStaffShift,
  };
}

export default useStaff;

export const useSingleStaff = (staffId:string) => {


  const singleStaff = useQuery({
    queryKey: ["singleStaff", staffId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.GET_SINGLE_STAFF(staffId)
      );
      return response.data;
    },
    enabled: !!staffId,
  })
  return{singleStaff}

}