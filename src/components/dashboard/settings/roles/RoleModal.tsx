"use client";

import { StaffRole, StaffRolePermissions } from "@/src/api/types";
import Modal from "@/src/components/modals/modal";
import { useEffect } from "react";
import PermissionTree from "./PermissionTree";
import { PrimaryInput } from "@/src/components/inputs/input";
import { useFormik } from "formik";
import * as Yup from "yup";
import { BiLoaderAlt } from "react-icons/bi";

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; permissions: StaffRolePermissions }) => void;
  initialData?: StaffRole | null;
  isEditMode?: boolean;
  isLoading?: boolean;
}

const defaultPermissions: StaffRolePermissions = {
  roleManagement: false,
  userManagement: false,
  admin: {
    dashboard: false,
    inventory: false,
    invoices: false,
    wallet: false,
    products: false,
    pos: false,
    reservation: false,
    staff: false,
    reports: false,
    settings: false,
  },
  accounting: {
    dashboard: false,
    invoices: false,
    wallet: false,
    transactions: false,
    cashflow: false,
    bank: false,
    reports: false,
    settings: false,
  },
  hr: {
    dashboard: false,
    salary: false,
    staff: false,
    documents: false,
    learning: false,
    self_service: false,
    employee_relations: false,
    settings: false,
  },
  sales: {
    orders: false,
    room_reservations: false,
    table_reservations: false,
  },
  kitchen: {
    kitchen: false,
    bar: false,
  },
};

const validationSchema = Yup.object({
  name: Yup.string().required("Role name is required"),
  permissions: Yup.object().required("Permissions are required"),
});

export default function RoleModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isEditMode,
  isLoading = false,
}: RoleModalProps) {
  const formik = useFormik({
    initialValues: {
      name: initialData?.name || "",
      permissions: initialData?.permissions || defaultPermissions,
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
    enableReinitialize: true,
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 max-h-[80vh] overflow-y-auto">
        <h3 className="text-xl font-bold leading-6 text-gray-900 mb-4">
          {isEditMode ? "Edit Role" : "Create New Role"}
        </h3>
        <form onSubmit={formik.handleSubmit}>
          <div className="space-y-4">
            <div>
              <PrimaryInput
                label="Role Name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name ? formik.errors.name : undefined}
                placeholder="Enter Role Name"
                variant="plain"
                bg="bg-primary/[4%]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Permission Control
              </label>
              <div className="border rounded-md p-4 space-y-4">
                <PermissionTree
                  permissions={formik.values.permissions}
                  onChange={(newPermissions) =>
                    formik.setFieldValue("permissions", newPermissions)
                  }
                />
              </div>
            </div>

            <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 flex-1 justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <BiLoaderAlt className="animate-spin size-4" />
                    {isEditMode ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>{isEditMode ? "Update" : "Create"}</>
                )}
              </button>
              <button
                type="button"
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                onClick={handleClose}
                disabled={isLoading}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
}
