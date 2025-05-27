import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { StaffRoleQueryTypes, StaffRole } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryResult,
  UseMutationResult,
} from "@tanstack/react-query";
import { useAtomValue } from "jotai";

function useStaffRoleQueries() {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();
  // Get all roles
  const getAllRoles: UseQueryResult<StaffRoleQueryTypes, Error> = useQuery({
    queryKey: ["staffRoles"],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.staffRoles.GET_ALL_ROLES);
      return response.data;
    },
    enabled: !!auth?.isAuthenticated,
    retry: false,
  });

  // Create role
  const createRole: UseMutationResult<
    StaffRole,
    Error,
    StaffRoleQueryTypes["role"]
  > = useMutation({
    mutationFn: async (payload: StaffRoleQueryTypes["role"]) => {
      const response = await api.post(
        APIEndpoints.staffRoles.CREATE_ROLE,
        payload
      );
      return response.data;
    },
    onError: (error: Error) => {
      notify(error.message || "Failed to create role", { type: "error" });
    },
    onSuccess: (data) => {
      notify("Role created successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  // Update role
  const updateRole: UseMutationResult<
    StaffRole,
    Error,
    { id: string; payload: StaffRoleQueryTypes["role"] }
  > = useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: StaffRoleQueryTypes["role"];
    }) => {
      const response = await api.put(
        APIEndpoints.staffRoles.UPDATE_ROLE(id),
        payload
      );
      return response.data;
    },
    onError: (error: Error) => {
      notify(error.message || "Failed to update role", { type: "error" });
    },
    onSuccess: () => {
      notify("Role updated successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  // Delete role
  const deleteRole: UseMutationResult<void, Error, string> = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(
        APIEndpoints.staffRoles.DELETE_ROLE(id)
      );
      return response.data;
    },
    onError: (error: Error) => {
      notify(error.message || "Failed to delete role", { type: "error" });
    },
    onSuccess: () => {
      notify("Role deleted successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: ["staffRoles"] });
  };

  return {
    getAllRoles,
    createRole,
    updateRole,
    deleteRole,
  };
}

export default useStaffRoleQueries;
