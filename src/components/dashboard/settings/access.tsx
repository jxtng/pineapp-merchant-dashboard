import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Toggle from "@/src/components/toggle/toggle";
import { usePermissions } from "@/src/hooks/dashboardQueries/usePermissions";
import {
  PermissionSections,
  PermissionSectionType,
  PermissionType,
} from "@/src/types/permissions";
import { CustomSpinner } from "@/src/components/loading/customSpinner";
import React from "react";
import { FaPen, FaTrash } from "react-icons/fa6";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";

export default function Access() {
  const { allPermissions, isLoadingPermissions, updatePermissionMutation } =
    usePermissions();
  const auth = useAtomValue<any>(authAtom);

  // Get the correct permission type based on the user being edited, not the current user
  const getPermissionType = (userType: string): PermissionType => {
    return userType === "MERCHANT" ? "manager" : "admin";
  };

  if (isLoadingPermissions) {
    return <CustomSpinner size="lg" />;
  }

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

  return (
    <div className="w-full space-y-8">
      {allPermissions?.map((permission) => {
        const permissionType = getPermissionType(permission.user.type);

        return (
          <div
            key={permission._id}
            className="w-full border-[1px] space-y-4 rounded-[10px] p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start"
          >
            <div className="w-full">
              <div className="flex w-full items-center">
                <div className="flex md:flex-row flex-col items-start md:justify-between flex-1 w-full ">
                  <div className="col">
                    <p className="lg:text-[25px] text-base md:text-[20px] leading-[37.5px] font-[500] text-[#333333]">
                      {permission.user.name}
                    </p>
                    <p className="font-[300] lg:text-base text-sm leading-[24px] text-[#333333]">
                      {permission.user.email}
                    </p>
                  </div>
                  <p className="bg-[#008B4D]/[69%] text-white lg:text-base text-sm rounded-[5px] py-[7px] px-[15px] text-center font-[300]">
                    {permission.user.type}
                  </p>
                </div>
                <div className="flex flex-1 w-full gap-4 justify-end items-start">
                  <button type="button" title="Edit user details">
                    <FaPen />
                  </button>
                  <button type="button" title="Delete users">
                    <FaTrash color="#E70000" />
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
      })}

      <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
        <p className="text-base md:text-lg lg:text-[25px] leading-[37.5px] font-[500] text-[#333333] my-5">
          Add new user
        </p>
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="Fname"
          placeholder="John Doe"
          type="text"
          label="First Name"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="email"
          placeholder="JohnDoe@johnDoe.doe"
          type="email"
          label="Email"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="role"
          placeholder="John Doe"
          type="text"
          label="Role"
          labelVariant="plain"
        />
        <PrimaryInput
          name="password"
          labelVariant="coloured"
          bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
          type="password"
          label="New Password"
        />

        <PrimaryInput
          name="confirm_password"
          labelVariant="coloured"
          bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
          type="password"
          label="Confirm Password"
        />
        <div className="flex items-end my-12  justify-end w-full">
          <PrimaryButton type="submit" width="w-full lg:h-[2.5rem] h-[2rem]">
            Save Changes
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
