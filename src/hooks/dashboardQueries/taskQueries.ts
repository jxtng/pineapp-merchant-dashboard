import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { authAtom } from "@/src/store/authAtoms";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { InferType } from "yup";
import { newTaskSchema } from "@/src/utils/schemas";
import { notify } from "@/src/utils/function";

export const useTask = () => {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();

  const createTask = useMutation({
    mutationFn: async (data: InferType<typeof newTaskSchema>) => {
      const response = await api.post(
        APIEndpoints.merchantStaff.TASK(auth?.merchant),
        data
      );

      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
      console.log("Error creating task", error);
    },
    onSuccess: () => {
      notify("Task created successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allTask"] });
    },
  });

  const updateTask = useMutation({
    mutationFn: async (
      data: Partial<InferType<typeof newTaskSchema>> & { taskId: string }
    ) => {
      const response = await api.put(
        APIEndpoints.merchantStaff.SINGLE_TASK(data.taskId, auth?.merchant),
        data
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Task updated successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allTask"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
    },
  });

  const deleteTask = useMutation({
    mutationFn: async (taskId: string) => {
      const response = await api.delete(
        APIEndpoints.merchantStaff.SINGLE_TASK(taskId, auth?.merchant)
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Task deleted successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allTask"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
    },
  });

  const updateTaskStaus = useMutation({
    mutationFn: async ({
      status,
      taskId,
    }: {
      status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
      taskId: string;
    }) => {
      const response = await api.put(
        APIEndpoints.merchantStaff.SINGLE_TASK(taskId, auth?.merchant),
        { status }
      );
      return response.data;
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: () => {
      notify("Task status updated successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["allTask"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
    },
  });

  return {
    createTask,
    updateTask,
    deleteTask,
    updateTaskStaus,
  };
};

export const useGetTasks = () => {
  const auth: any = useAtomValue(authAtom);
  return useQuery({
    queryKey: ["allTask", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.TASK(auth?.merchant)
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useGetTask = (taskId: string) => {
  const auth: any = useAtomValue(authAtom);
  const task = useQuery({
    queryKey: ["task", taskId],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.merchantStaff.SINGLE_TASK(taskId, auth?.merchant)
      );
      return response.data;
    },
    enabled: !!taskId,
  });
  return { task };
};
