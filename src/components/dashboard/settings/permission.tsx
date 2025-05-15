import { FaTrash, FaChevronDown, FaChevronUp } from "react-icons/fa6";
import Toggle from "../../toggle/toggle";
import {
  PermissionSections,
  PermissionSectionType,
  PermissionType,
} from "@/src/types/permissions";
import { CustomSpinner } from "../../loading/customSpinner";
import { usePermissions } from "@/src/hooks/dashboardQueries/usePermissions";
import { useState } from "react";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { isEmpty } from "lodash";
import Empty from "../../Empty";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import Modal, { useModal } from "../../modals/modal";
import { CgDanger } from "react-icons/cg";
import { PrimaryButton } from "../../button/button";
import Spinner from "../../spinner";

const Permissions = () => {
  const { allPermissions, isLoadingPermissions, updatePermissionMutation } =
    usePermissions();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [expandedUsers, setExpandedUsers] = useState<Record<string, boolean>>(
    {}
  );
  const auth = useAtomValue<any>(authAtom);
  const {
    isOpen: isDeleteModalOpen,
    openModal: openDeleteModal,
    closeModal: closeDeleteModal,
  } = useModal();
  const { deleteStaff } = useStaff();

  // Get the correct permission type based on the user being edited, not the current user
  const getPermissionType = (userType: string): PermissionType => {
    return userType === "MERCHANT" ? "manager" : "admin";
  };

  const handleDelete = (userId: string) => {
    setSelectedUser(userId);
    openDeleteModal();
  };

  const confirmDelete = () => {
    if (selectedUser) {
      deleteStaff.mutate(selectedUser, {
        onSuccess: () => {
          closeDeleteModal();
          setSelectedUser(null);
        },
      });
    }
  };

  const toggleUserPermissions = (userId: string) => {
    setExpandedUsers((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  };

  const handleTogglePermission = (
    userId: string,
    section: PermissionType,
    permission: string,
    currentValue: boolean,
    userType: string
  ) => {
    const userPermission = allPermissions?.find((p) => p.user._id === userId);
    if (!userPermission) return;

    // Get the correct section based on the user being edited
    const correctSection = getPermissionType(userType);

    // Create a deep copy of the permissions object
    const updatedPermissions: PermissionSections = {
      ...userPermission.permissions,
      [correctSection]: {
        ...userPermission.permissions[correctSection],
        [permission]: !currentValue,
      },
    };

    updatePermissionMutation.mutate({
      permissionId: userPermission._id,
      permissions: updatedPermissions,
      isAdmin: auth?.type === "ADMIN",
    });
  };
  const renderPermissionToggles = (
    permissions: PermissionSectionType,
    section: PermissionType,
    userId: string,
    userType: string
  ) => {
    if (!permissions) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
        {Object.entries(permissions).map(([key, value]) => (
          <div
            key={`${userId}-${section}-${key}`}
            className="flex items-center bg-slate-50 py-2 px-3 rounded-md"
          >
            <Toggle
              onChange={() =>
                handleTogglePermission(userId, section, key, value, userType)
              }
              label={
                key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")
              }
              checked={Boolean(value)}
            />
          </div>
        ))}
      </div>
    );
  };

  if (isLoadingPermissions) {
    return <CustomSpinner size="lg" />;
  }
  return (
    <div className="space-y-4">
      {isEmpty(allPermissions) ? (
        <div className="w-full border rounded-[12px] p-8 bg-white shadow-sm border-slate-200">
          <Empty
            title="No Staff Members"
            description="Add staff members to manage their permissions and access levels."
          />
        </div>
      ) : (
        allPermissions?.map((permission) => {
          const permissionType = getPermissionType(permission.user.type);

          return (
            <div
              key={permission._id}
              className="w-full border rounded-[12px] p-4 bg-white/90 font-manrope border-slate-200 shadow-sm"
            >
              <div className="w-full">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-medium text-lg">
                      {permission.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-lg font-medium text-neutral-800">
                        {permission.user.name}
                      </p>
                      <p className="text-sm text-neutral-600">
                        {permission.user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-primary/[69%] text-white text-xs rounded-md py-1 px-2 text-center font-medium">
                      {permission.user.type}
                    </span>
                    <PrimaryButton
                      onClick={() => toggleUserPermissions(permission.user._id)}
                      type="button"
                      variant="transparent"
                      className="flex items-center gap-2 border border-slate-300 rounded-md px-3 py-2"
                    >
                      <span className="text-sm">Manage Permissions</span>
                      <FaChevronDown className="text-xs" />{" "}
                    </PrimaryButton>
                    <PrimaryButton
                      onClick={() => handleDelete(permission.user._id)}
                      type="button"
                      title="Delete user"
                      variant="red"
                      className="w-fit px-3 py-3"
                    >
                      <FaTrash className="text-base" />
                    </PrimaryButton>
                  </div>
                </div>

                {expandedUsers[permission.user._id] && (
                  <div className="flex w-full flex-col justify-between mt-4 border border-slate-200 rounded-lg bg-white shadow-sm animate-fadeIn">
                    <div className="w-full bg-slate-50 border-b border-slate-200 px-4 py-3">
                      <h3 className="text-sm font-medium text-neutral-700">
                        Permission Settings
                        <span className="ml-2 text-xs text-neutral-500">
                          (
                          {permission.user.type === "MERCHANT"
                            ? "Merchant"
                            : "Staff"}{" "}
                          permissions)
                        </span>
                      </h3>
                    </div>
                    <div className="p-4">
                      {renderPermissionToggles(
                        permission.permissions[permissionType],
                        permissionType,
                        permission.user._id,
                        permission.user.type
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        className="max-w-lg"
      >
        <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
        <div className="min-h-[20vh] grid place-items-center">
          <p>Are you sure you want to delete this user?</p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              onClick={closeDeleteModal}
              disabled={deleteStaff?.isPending}
            >
              No, Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={confirmDelete}
              variant="red"
              disabled={deleteStaff?.isPending}
            >
              {deleteStaff?.isPending ? <Spinner /> : "Yes, Delete"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Permissions;
