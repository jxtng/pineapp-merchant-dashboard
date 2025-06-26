import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { notify } from "@/src/utils/function";
// import type { Permissions, UserPermission } from "@/src/types/permissions";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { Permissions } from "@/src/schemas/permissions";

interface PermissionPayload {
  permissionId: string;
  permissions: any;
  isAdmin: boolean;
}

export const usePermissions = () => {
  const queryClient = useQueryClient();
  const auth = useAtomValue<any>(authAtom);

  const { data: allPermissions, isLoading: isLoadingPermissions } = useQuery<
    any[]
  >({
    queryKey: ["permissions"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.permissions.GET_ALL_PERMISSIONS
      );
      return response.data.permissions;
    },
    enabled: !!auth?.isAuthenticated, // Only run when authenticated
    retry: false, // Don't retry on failed requests
  });

  const { data: currentUserPermissions, isLoading: isLoadingCurrentUser } =
    useQuery<Permissions>({
      queryKey: ["currentUserPermissions"],
      queryFn: async () => {
        const response = await api.get(
          APIEndpoints.permissions.GET_CURRENT_USER_PERMISSIONS
        );
        return response.data.permissions.admin;
      },
      enabled: !!auth?.isAuthenticated, // Only run when authenticated
      retry: false, // Don't retry on failed requests
    });

  const updatePermissionMutation = useMutation({
    mutationFn: async (payload: PermissionPayload) => {
      // Change the endpoint selection to use the user's type
      // const endpoint =
      //   auth?.type === "ADMIN"
      //     ? APIEndpoints.permissions.UPDATE_ADMIN_PERMISSION(
      //         payload.permissionId
      //       )
      //     : APIEndpoints.permissions.UPDATE_STAFF_PERMISSION(
      //         payload.permissionId
      //       );

      const response = await api.put(
        APIEndpoints.permissions.UPDATE_STAFF_PERMISSION(payload.permissionId),
        {
          permissions: payload.permissions,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      notify("Permissions updated successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["permissions"] });
    },
    onError: (error: any) => {
      notify(error.message || "Failed to update permissions", {
        type: "error",
      });
    },
  });

  return {
    allPermissions,
    currentUserPermissions,
    isLoadingPermissions,
    isLoadingCurrentUser,
    updatePermissionMutation,
  };
};
