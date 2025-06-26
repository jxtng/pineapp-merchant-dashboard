export interface Permissions {
  dashboard: boolean;
  inventory: boolean;
  invoices: boolean;
  wallet: boolean;
  products: boolean;
  pos: boolean;
  reservation: boolean;
  staff: boolean;
  reports: boolean;
  settings: boolean;
}

// User permission data structure
export interface UserPermission {
  permissions: Permissions;
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    type: string;
  };
}
