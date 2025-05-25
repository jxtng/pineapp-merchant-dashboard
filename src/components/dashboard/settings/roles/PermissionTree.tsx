"use client";

import { StaffRolePermissions } from "@/src/api/types";
import { useState } from "react";

interface PermissionTreeProps {
  permissions: StaffRolePermissions;
  onChange: (permissions: StaffRolePermissions) => void;
}

const formatLabel = (key: string): string => {
  return key
    .split(/(?=[A-Z])/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function PermissionTree({
  permissions,
  onChange,
}: PermissionTreeProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleParentChange = (
    section: keyof StaffRolePermissions,
    checked: boolean
  ) => {
    const newPermissions = { ...permissions };

    if (typeof newPermissions[section] === "boolean") {
      (newPermissions[section] as boolean) = checked;
    } else if (typeof newPermissions[section] === "object") {
      Object.keys(newPermissions[section]).forEach((key) => {
        (newPermissions[section] as any)[key] = checked;
      });
    }

    onChange(newPermissions);
  };

  const handleChildChange = (
    section: keyof StaffRolePermissions,
    key: string,
    checked: boolean
  ) => {
    const newPermissions = { ...permissions };
    if (typeof newPermissions[section] === "object") {
      (newPermissions[section] as any)[key] = checked;
    }
    onChange(newPermissions);
  };

  const isParentChecked = (section: keyof StaffRolePermissions): boolean => {
    if (typeof permissions[section] === "boolean") {
      return Boolean(permissions[section]);
    }
    if (typeof permissions[section] === "object") {
      const values = Object.values(permissions[section] as object);
      return values.every((value) => value === true);
    }
    return false;
  };

  const isParentIndeterminate = (section: keyof StaffRolePermissions) => {
    if (typeof permissions[section] === "object") {
      const values = Object.values(permissions[section] as object);
      const hasTrue = values.some((value) => value === true);
      const hasFalse = values.some((value) => value === false);
      return hasTrue && hasFalse;
    }
    return false;
  };

  const renderCheckbox = (
    label: string,
    checked: boolean,
    onChange: (checked: boolean) => void,
    indeterminate: boolean = false
  ) => (
    <label className="inline-flex items-center space-x-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        ref={(input) => {
          if (input) {
            input.indeterminate = indeterminate;
          }
        }}
        className="rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );

  return (
    <div className="space-y-4">
      {Object.entries(permissions).map(([section, value], index, array) => (
        <div
          key={section}
          className={`${index !== array.length - 1 ? "border-b pb-4" : ""}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {renderCheckbox(
                formatLabel(section),
                isParentChecked(section as keyof StaffRolePermissions),
                (checked) =>
                  handleParentChange(
                    section as keyof StaffRolePermissions,
                    checked
                  ),
                isParentIndeterminate(section as keyof StaffRolePermissions)
              )}
            </div>
            {typeof value === "object" && Object.keys(value).length > 0 && (
              <button
                type="button"
                onClick={() => toggleSection(section)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                aria-label={`Toggle ${section} section`}
              >
                {expandedSections.includes(section) ? "−" : "+"}
              </button>
            )}
          </div>

          {typeof value === "object" &&
            expandedSections.includes(section) &&
            Object.entries(value).map(([key, checked]) => (
              <div key={key} className="ml-6 mt-2">
                {renderCheckbox(
                  formatLabel(key),
                  checked as boolean,
                  (newChecked) =>
                    handleChildChange(
                      section as keyof StaffRolePermissions,
                      key,
                      newChecked
                    )
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}
