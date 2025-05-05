import { FaTrash } from "react-icons/fa6";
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

    return Object.entries(permissions).map(([key, value]) => (
      <Toggle
        key={`${userId}-${section}-${key}`}
        onChange={() =>
          handleTogglePermission(userId, section, key, value, userType)
        }
        label={key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}
        checked={Boolean(value)}
      />
    ));
  };

  if (isLoadingPermissions) {
    return <CustomSpinner size="lg" />;
  }

  return (
    <>
      {isEmpty(allPermissions) ? (
        <Empty
          title="No Staff Members"
          description="Add staff members to manage their permissions and access levels."
        />
      ) : (
        allPermissions?.map((permission) => {
          const permissionType = getPermissionType(permission.user.type);

          return (
            <div
              key={permission._id}
              className="w-full border-[1px] space-y-4 rounded-[10px] p-8 bg-primary/[4%] font-manrope border-primary/[40%] items-start"
            >
              <div className="w-full">
                <div className="flex w-full items-center">
                  <div className="flex md:flex-row flex-col items-start md:justify-between flex-1 w-full ">
                    <div className="col">
                      <p className="lg:text-[25px] text-base md:text-[20px] leading-[37.5px] font-[500] text-neutral-800">
                        {permission.user.name}
                      </p>
                      <p className="font-[300] lg:text-base text-sm leading-[24px] text-neutral-800">
                        {permission.user.email}
                      </p>
                    </div>
                    <p className="bg-primary/[69%] text-white lg:text-base text-sm rounded-[5px] py-[7px] px-[15px] text-center font-[300]">
                      {permission.user.type}
                    </p>
                  </div>
                  <div className="flex flex-1 w-full gap-4 justify-end items-start">
                    <button
                      onClick={() => handleDelete(permission.user._id)}
                      type="button"
                      title="Delete users"
                    >
                      <FaTrash color="#E70000" className="text-xl" />
                    </button>
                  </div>
                </div>
                <div className="flex w-full flex-wrap justify-between my-5">
                  {renderPermissionToggles(
                    permission.permissions[permissionType],
                    permissionType,
                    permission.user._id,
                    permission.user.type
                  )}
                </div>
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
    </>
  );
};

export default Permissions;
