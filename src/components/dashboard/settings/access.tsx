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
import { useFormik } from "formik";
import * as Yup from "yup";
import { useQuickAddStaff } from "@/src/hooks/dashboardQueries/useSettings";
import Modal, { useModal } from "@/src/components/modals/modal";
import { CgDanger } from "react-icons/cg";
import Spinner from "@/src/components/spinner";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { QuickAddStaffPayload } from "@/src/types/staff";
import { PrimarySelection } from "@/src/components/inputs/select";
import Empty from "@/src/components/Empty";
import { isEmpty } from "lodash";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone_number: Yup.string().required("Phone number is required"),
  gender: Yup.string().oneOf(["male", "female"]).required("Gender is required"),
  role: Yup.string().oneOf(["STAFF", "ADMIN"]).required("Role is required"),
  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&]{8,64}$/,
      "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character"
    )
    .required("Password is required"),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function Access() {
  const { allPermissions, isLoadingPermissions, updatePermissionMutation } =
    usePermissions();
  const { isOpen, openModal, closeModal } = useModal();
  const [selectedUser, setSelectedUser] = React.useState<string | null>(null);
  const { deleteStaff } = useStaff();
  const auth = useAtomValue<any>(authAtom);
  const quickAddStaff = useQuickAddStaff();

  const formik = useFormik<QuickAddStaffPayload>({
    initialValues: {
      name: "",
      email: "",
      phone_number: "",
      gender: "male",
      role: "STAFF",
      password: "",
      confirm_password: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      quickAddStaff.mutate(values, {
        onSuccess: () => {
          resetForm();
        },
      });
    },
  });

  const handleDelete = (userId: string) => {
    setSelectedUser(userId);
    openModal();
  };

  const confirmDelete = () => {
    if (selectedUser) {
      deleteStaff.mutate(selectedUser, {
        onSuccess: () => {
          closeModal();
          setSelectedUser(null);
        },
      });
    }
  };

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

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ];

  const roleOptions = [
    { value: "STAFF", label: "Staff" },
    { value: "ADMIN", label: "Admin" },
  ];

  return (
    <div className="w-full space-y-8">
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

      <form
        onSubmit={formik.handleSubmit}
        className="w-full border-[1px] rounded-[10px] md:p-6 p-4 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start space-y-4"
      >
        <p className="text-base md:text-lg lg:text-[25px] leading-[37.5px] font-[500] text-[#333333] pb-2">
          Add new user
        </p>

        <PrimaryInput
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name ? formik.errors.name : undefined}
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray"
          placeholder="John Doe"
          type="text"
          label="Full Name"
          labelVariant="plain"
        />
        <PrimaryInput
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : undefined}
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray"
          placeholder="johndoe@example.com"
          type="email"
          label="Email"
          labelVariant="plain"
        />

        <PrimaryInput
          name="phone_number"
          value={formik.values.phone_number}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.phone_number ? formik.errors.phone_number : undefined
          }
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray"
          placeholder="+234..."
          type="tel"
          label="Phone Number"
          labelVariant="plain"
        />

        <PrimarySelection
          label="Gender"
          name="gender"
          placeholder="Select gender"
          value={formik.values.gender}
          onChange={(e) => {
            const value = e.target.value as "male" | "female";
            if (value === "male" || value === "female") {
              formik.setFieldValue("gender", value);
            }
          }}
          onBlur={formik.handleBlur}
          options={genderOptions}
          variant="plain"
          error={formik.touched.gender ? formik.errors.gender : undefined}
        />

        <PrimarySelection
          label="Role"
          name="role"
          placeholder="Select role"
          value={formik.values.role}
          onChange={(e) => {
            const value = e.target.value as "STAFF" | "ADMIN";
            if (value === "STAFF" || value === "ADMIN") {
              formik.setFieldValue("role", value);
            }
          }}
          onBlur={formik.handleBlur}
          options={roleOptions}
          variant="plain"
          error={formik.touched.role ? formik.errors.role : undefined}
        />

        <PrimaryInput
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password ? formik.errors.password : undefined}
          bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray"
          type="password"
          label="Password"
          labelVariant="coloured"
        />
        <PasswordRequirements password={formik.values.password} />

        <PrimaryInput
          name="confirm_password"
          value={formik.values.confirm_password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.confirm_password
              ? formik.errors.confirm_password
              : undefined
          }
          bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray"
          type="password"
          label="Confirm Password"
          labelVariant="coloured"
        />

        <div className="flex items-end my-12 justify-end w-full">
          <PrimaryButton
            type="submit"
            width="w-full lg:h-[2.5rem] h-[2rem]"
            disabled={quickAddStaff.isPending}
          >
            {quickAddStaff.isPending ? "Adding..." : "Add User"}
          </PrimaryButton>
        </div>
      </form>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-lg">
        <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
        <div className="min-h-[20vh] grid place-items-center">
          <p>Are you sure you want to delete this user?</p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              onClick={closeModal}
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
}
