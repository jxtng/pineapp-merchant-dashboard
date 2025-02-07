// Base shared permissions that appear in multiple sections
interface BasePermission {
  dashboard: boolean;
  settings: boolean;
  reports: boolean;
}

// Admin specific permissions
export interface AdminPermission extends BasePermission {
  inventory: boolean;
  invoices: boolean;
  wallet: boolean;
  staff: boolean;
}

// Manager specific permissions
export interface ManagerPermission extends BasePermission {
  products: boolean;
  pos: boolean;
  inventory: boolean;
  reservation: boolean;
  staff: boolean;
}

export type PermissionType = "admin" | "manager";

// Type representing any of the permission section types
export type PermissionSectionType = AdminPermission | ManagerPermission;

// Complete permissions structure containing all section types
export interface PermissionSections {
  admin: AdminPermission;
  manager: ManagerPermission;
}

// User permission data structure
export interface UserPermission {
  permissions: PermissionSections;
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    type: string;
  };
}
