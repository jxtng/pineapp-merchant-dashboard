"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { PrimaryButton } from "@/src/components/button/button";
import { useSingleStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import useStaffRoleQueries from "@/src/hooks/dashboardQueries/staffRoleQueries";
import { useConfetti } from "@/src/hooks/useConfetti";
import Modal from "@/src/components/modals/modal";
import { stIcons } from "@/src/assets/icons";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { notify } from "@/src/utils/function";
import { BiPlus, BiLoaderAlt } from "react-icons/bi";
import DeleteConfirmationModal from "@/src/components/modals/DeleteConfirmationModal";
import EmptyState from "@/src/components/EmptyState";
import { FaPencilAlt } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";

const inviteStaffSchema = Yup.object({
  staff_id: Yup.string().required("Staff ID is required"),
  staff_role_id: Yup.string().required("Role is required"),
});

export default function CreateUserAccess() {
  const auth = useAtomValue<any>(authAtom);
  const queryClient = useQueryClient();
  const fireConfetti = useConfetti();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Get roles for dropdown
  const { getAllRoles } = useStaffRoleQueries();
  const { data: rolesData } = getAllRoles;
  const roles = rolesData?.staffRoles || [];

  // Get all staff access
  const getAllStaffAccess = useQuery({
    queryKey: ["staff-access"],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.staffAccess.GET_ALL_STAFF_ACCESS
      );
      return response.data;
    },
  });

  const inviteStaffMutation = useMutation({
    mutationFn: async (values: { staff_id: string; staff_role_id: string }) => {
      const response = await api.post(
        APIEndpoints.merchantStaff.INVITE_STAFF(auth?.merchant),
        values
      );
      return response.data;
    },
    onSuccess: () => {
      setSuccessMessage(
        "Staff invited successfully!\nAccount setup details have been sent to their email."
      );
      setIsSuccessModalOpen(true);
      setIsCreateModalOpen(false);
      fireConfetti();
      queryClient.invalidateQueries({ queryKey: ["staff-access"] });
      formik.resetForm();
    },
    onError: (error: any) => {
      notify(error.message || "Failed to invite staff", { type: "error" });
    },
  });

  const updateStaffAccess = useMutation({
    mutationFn: async ({ id, role_id }: { id: string; role_id: string }) => {
      const response = await api.put(
        APIEndpoints.staffAccess.UPDATE_STAFF_ACCESS(id),
        {
          role_id,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      setSuccessMessage("Staff role updated successfully!");
      setIsSuccessModalOpen(true);
      setIsCreateModalOpen(false);
      fireConfetti();
      queryClient.invalidateQueries({ queryKey: ["staff-access"] });
    },
    onError: (error: any) => {
      notify(error.message || "Failed to update staff role", { type: "error" });
    },
  });

  const deleteStaffAccess = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(
        APIEndpoints.staffAccess.DELETE_STAFF_ACCESS(id)
      );
      return response.data;
    },
    onSuccess: () => {
      notify("Staff access removed successfully", { type: "success" });
      queryClient.invalidateQueries({ queryKey: ["staff-access"] });
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    },
    onError: (error: any) => {
      notify(error.message || "Failed to remove staff access", {
        type: "error",
      });
    },
  });

  const formik = useFormik({
    initialValues: {
      staff_id: "",
      staff_role_id: "",
    },
    validationSchema: inviteStaffSchema,
    onSubmit: (values) => {
      inviteStaffMutation.mutate(values);
    },
  });

  // Lookup staff details when ID is entered
  const { singleStaff } = useSingleStaff(formik.values.staff_id);
  const { data: staffData, isLoading: isLoadingStaff } = singleStaff;

  const handleDelete = (user: any) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleEdit = (staff: any) => {
    setSelectedUser(staff);
    formik.setValues({
      staff_id: staff._id,
      staff_role_id: staff.role?._id || "",
    });
    setIsCreateModalOpen(true);
  };

  const handleUpdateRole = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent form submission
    if (!selectedUser?._id || !formik.values.staff_role_id) return;
    try {
      await updateStaffAccess.mutateAsync({
        id: selectedUser._id,
        role_id: formik.values.staff_role_id,
      });
    } catch (error) {
      // Error is already handled by the mutation
      console.error("Update error:", error);
    }
  };

  const handleDeleteAccess = async () => {
    if (!selectedUser?._id) return;
    await deleteStaffAccess.mutateAsync(selectedUser._id);
  };

  if (getAllStaffAccess.isLoading) {
    return <div className="w-full text-center">Loading...</div>;
  }

  const staffs = getAllStaffAccess.data?.staffs || [];

  if (!staffs.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <EmptyState
          title="No Staff Access"
          description="No staff members have been assigned roles yet."
          buttonText="Invite Staff"
          onClick={() => setIsCreateModalOpen(true)}
        />
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            formik.resetForm();
          }}
        >
          <InviteStaffForm
            formik={formik}
            staffData={staffData?.staff}
            isLoadingStaff={isLoadingStaff}
            roles={roles}
            isSubmitting={inviteStaffMutation.isPending}
            onCancel={() => {
              setIsCreateModalOpen(false);
              formik.resetForm();
            }}
            onSubmit={formik.handleSubmit}
          />
        </Modal>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold">Staff Access Management</h1>
        <button
          type="button"
          onClick={() => {
            setSelectedUser(null);
            formik.resetForm();
            setIsCreateModalOpen(true);
          }}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={inviteStaffMutation.isPending}
        >
          {inviteStaffMutation.isPending ? (
            <>
              <BiLoaderAlt className="animate-spin" />
              Inviting...
            </>
          ) : (
            <>
              <BiPlus /> Invite Staff
            </>
          )}
        </button>
      </div>

      {/* Staff List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Desktop View */}
        <div className="hidden md:block">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-medium text-gray-600">
                  Staff Name
                </th>
                <th className="text-left py-4 px-6 font-medium text-gray-600">
                  Role
                </th>
                <th className="text-right py-4 px-6 font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {staffs.map((staff: any) => (
                <tr key={staff._id} className="hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <h3 className="font-medium text-gray-900">{staff.name}</h3>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {staff.role?.name || "Unassigned"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => handleEdit(staff)}
                        className="p-2 text-primary hover:text-primary/90"
                        title="Edit role"
                      >
                        <FaPencilAlt className="text-xl" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(staff)}
                        className="p-2 text-red-600 hover:text-red-900"
                        title="Remove access"
                        disabled={
                          deleteStaffAccess.isPending &&
                          selectedUser?._id === staff._id
                        }
                      >
                        {deleteStaffAccess.isPending &&
                        selectedUser?._id === staff._id ? (
                          <BiLoaderAlt className="text-xl animate-spin" />
                        ) : (
                          <HiTrash className="text-xl" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="md:hidden divide-y divide-gray-200">
          {staffs.map((staff: any) => (
            <div key={staff._id} className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">{staff.name}</h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(staff)}
                    className="p-2 text-primary hover:text-primary/90"
                    title="Edit role"
                  >
                    <FaPencilAlt className="text-lg" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(staff)}
                    className="p-2 text-red-600 hover:text-red-900"
                    title="Remove access"
                    disabled={
                      deleteStaffAccess.isPending &&
                      selectedUser?._id === staff._id
                    }
                  >
                    {deleteStaffAccess.isPending &&
                    selectedUser?._id === staff._id ? (
                      <BiLoaderAlt className="text-lg animate-spin" />
                    ) : (
                      <HiTrash className="text-lg" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  {staff.role?.name || "Unassigned"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Form Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setSelectedUser(null);
          formik.resetForm();
        }}
      >
        <InviteStaffForm
          formik={formik}
          staffData={selectedUser || staffData?.staff}
          isLoadingStaff={isLoadingStaff}
          roles={roles}
          isSubmitting={
            selectedUser
              ? updateStaffAccess.isPending
              : inviteStaffMutation.isPending
          }
          onCancel={() => {
            setIsCreateModalOpen(false);
            setSelectedUser(null);
            formik.resetForm();
          }}
          isEditMode={!!selectedUser}
          onSubmit={selectedUser ? handleUpdateRole : formik.handleSubmit}
        />
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      >
        <div className="relative pb-10">
          <div className="w-max mx-auto">{stIcons["successSticker"]()}</div>{" "}
          <div className="text-center">
            <h2 className="mt-10 text-xl font-bold text-primary whitespace-pre-line">
              {successMessage}
            </h2>{" "}
            <p className="text-base font-medium mt-6">
              {selectedUser
                ? "The staff role has been successfully updated with the selected permissions."
                : "The staff has been successfully invited with the selected role and permissions. Their login credentials have been sent to their email address."}
            </p>
            <button
              type="button"
              onClick={() => setIsSuccessModalOpen(false)}
              className="mt-8 px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setSelectedUser(null);
        }}
        onConfirm={handleDeleteAccess}
        title="Remove Staff Access"
        description={`Are you sure you want to remove access for "${selectedUser?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}

function InviteStaffForm({
  formik,
  staffData,
  isLoadingStaff,
  roles,
  isSubmitting,
  onCancel,
  isEditMode = false,
  onSubmit,
}: {
  formik: any;
  staffData: any;
  isLoadingStaff: boolean;
  roles: any[];
  isSubmitting: boolean;
  onCancel: () => void;
  isEditMode?: boolean;
  onSubmit: (e?: any) => void;
}) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-6">
        {isEditMode ? "Update Staff Role" : "Invite Staff"}
      </h2>
      <form onSubmit={onSubmit} className="space-y-6">
        {!isEditMode && (
          <>
            <PrimaryInput
              name="staff_id"
              value={formik.values.staff_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.staff_id ? formik.errors.staff_id : undefined
              }
              label="Staff ID"
              placeholder="Enter Staff ID"
              type="text"
            />

            <PrimaryInput
              value={staffData?.name || ""}
              disabled
              label="Full Name"
              name="fullName"
              placeholder="Automatically generated"
              type="text"
            />

            <PrimaryInput
              value={staffData?.email || ""}
              disabled
              label="Email"
              name="email"
              placeholder="Automatically generated"
              type="email"
            />

            <PrimaryInput
              value={staffData?.phone_number || ""}
              disabled
              label="Phone Number"
              name="phoneNumber"
              placeholder="Automatically generated"
              type="tel"
            />

            {isLoadingStaff && formik.values.staff_id && (
              <div className="text-center text-primary">
                Loading staff details...
              </div>
            )}

            {formik.values.staff_id && !isLoadingStaff && !staffData && (
              <div className="text-red-500">Staff not found</div>
            )}
          </>
        )}

        {isEditMode && (
          <div className="mb-6">
            <PrimaryInput
              name="staff_name"
              value={staffData?.name}
              label="Staff Name"
              type="text"
            />
          </div>
        )}

        <Select
          name="staff_role_id"
          label="Role"
          placeholder="Select Staff Role"
          options={roles.map((role) => ({
            value: role._id,
            label: role.name,
          }))}
          variant="plain"
          value={formik.values.staff_role_id}
          onSelect={(option: { value: string; label: string }) =>
            formik.setFieldValue("staff_role_id", option.value)
          }
          error={
            formik.touched.staff_role_id
              ? formik.errors.staff_role_id
              : undefined
          }
        />

        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => {
              formik.resetForm();
              onCancel();
            }}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <PrimaryButton
            type="submit"
            disabled={
              !formik.isValid ||
              (!isEditMode && (isLoadingStaff || !staffData)) ||
              isSubmitting
            }
            className="flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                {isEditMode ? "Updating..." : "Inviting..."}
              </>
            ) : isEditMode ? (
              "Update Role"
            ) : (
              "Invite Staff"
            )}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}
