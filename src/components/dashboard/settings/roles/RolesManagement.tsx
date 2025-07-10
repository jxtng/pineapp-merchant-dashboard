"use client";

import useStaffRoleQueries from "@/src/hooks/dashboardQueries/staffRoleQueries";
import { useConfetti } from "@/src/hooks/useConfetti";
import { useState } from "react";
import { StaffRole } from "@/src/api/types";
import EmptyState from "@/src/components/EmptyState";
import RolesList from "./RolesList";
import RoleModal from "./RoleModal";
import DeleteConfirmationModal from "@/src/components/modals/DeleteConfirmationModal";
import { BiPlus } from "react-icons/bi";
import Modal from "@/src/components/modals/modal";
import { stIcons } from "@/src/assets/icons";

export default function RolesManagement() {
  const { getAllRoles, createRole, updateRole, deleteRole } =
    useStaffRoleQueries();
  const fireConfetti = useConfetti();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<StaffRole | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const { data, isLoading: isLoadingRoles } = getAllRoles;
  const roles = data?.staffRoles || [];

  const handleCreateRole = async (roleData: any) => {
    try {
      await createRole.mutateAsync(roleData);
      setIsCreateModalOpen(false);
      setSuccessMessage("Role created successfully!");
      setIsSuccessModalOpen(true);
      fireConfetti();
    } catch (error) {
      console.error("Error creating role:", error);
    }
  };

  const handleUpdateRole = async (roleData: any) => {
    if (!selectedRole?._id) return;
    try {
      await updateRole.mutateAsync({
        id: selectedRole._id,
        payload: roleData,
      });
      setIsCreateModalOpen(false);
      setSelectedRole(null);
      setIsEditMode(false);
      setSuccessMessage("Role updated successfully!");
      setIsSuccessModalOpen(true);
      fireConfetti();
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  const handleDeleteRole = async () => {
    if (!selectedRole?._id) return;
    try {
      await deleteRole.mutateAsync(selectedRole._id);
      setIsDeleteModalOpen(false);
      setSelectedRole(null);
    } catch (error) {
      console.error("Error deleting role:", error);
    }
  };

  const handleEdit = (role: StaffRole) => {
    setSelectedRole(role);
    setIsEditMode(true);
    setIsCreateModalOpen(true);
  };

  const handleDelete = (role: StaffRole) => {
    setSelectedRole(role);
    setIsDeleteModalOpen(true);
  };

  if (isLoadingRoles) {
    return <div className="w-full text-center">Loading...</div>;
  }

  if (!roles.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <EmptyState
          title="No Roles Created Yet"
          description="Create your first role to manage user permissions"
          buttonText="Create Role"
          onClick={() => setIsCreateModalOpen(true)}
        />
        <RoleModal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            setSelectedRole(null);
            setIsEditMode(false);
          }}
          onSubmit={handleCreateRole}
          initialData={null}
          isEditMode={false}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold">Role Management</h1>
        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <BiPlus /> Add New Role
        </button>
      </div>

      <RolesList roles={roles} onEdit={handleEdit} onDelete={handleDelete} />

      <RoleModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setSelectedRole(null);
          setIsEditMode(false);
        }}
        onSubmit={isEditMode ? handleUpdateRole : handleCreateRole}
        initialData={selectedRole}
        isEditMode={isEditMode}
        isLoading={
          (isEditMode && updateRole.isPending) ||
          (!isEditMode && createRole.isPending)
        }
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setSelectedRole(null);
        }}
        onConfirm={handleDeleteRole}
        title="Delete Role"
        description={`Are you sure you want to delete the role "${selectedRole?.name}"? This action cannot be undone.`}
      />

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      >
        <div className="relative pb-10">
          <div className="w-max mx-auto">{stIcons["successSticker"]()}</div>
          <div className="text-center">
            <h2 className="mt-10 text-xl font-bold text-primary">
              {successMessage}
            </h2>
            <p className="text-base font-medium mt-6">
              The role has been {isEditMode ? "updated" : "created"}{" "}
              successfully with all specified permissions.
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
    </div>
  );
}
