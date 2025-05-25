"use client";

import { StaffRole } from "@/src/api/types";
import { FaPencilAlt } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";

interface RolesListProps {
  roles: StaffRole[];
  onEdit: (role: StaffRole) => void;
  onDelete: (role: StaffRole) => void;
}

export default function RolesList({ roles, onEdit, onDelete }: RolesListProps) {
  return (
    <div>
      {/* Mobile View */}
      <div className="md:hidden space-y-4">
        {roles.map((role) => (
          <div
            key={role._id}
            className="bg-white rounded-lg shadow p-4 space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  {role.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Last updated:{" "}
                  {new Date(role.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => onEdit(role)}
                  className="text-primary hover:text-primary/90 p-2"
                  aria-label={`Edit ${role.name} role`}
                >
                  <FaPencilAlt className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(role)}
                  className="text-red-600 hover:text-red-900 p-2"
                  aria-label={`Delete ${role.name} role`}
                >
                  <HiTrash className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Role Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Last Updated
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {roles.map((role) => (
              <tr key={role._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {role.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {new Date(role.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => onEdit(role)}
                    className="text-primary hover:text-primary/90 mr-4"
                    aria-label={`Edit ${role.name} role`}
                  >
                    <FaPencilAlt className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(role)}
                    className="text-red-600 hover:text-red-900"
                    aria-label={`Delete ${role.name} role`}
                  >
                    <HiTrash className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
