export const APIEndpoints = {
  auth: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    VERIFY: "/auth/verify",
    MERCHANTS: "/merchants",
    MERCHANT_CATEGORY: "/merchants/category",
    BANK_LIST: "/payments/banks",
    BANK_DETAILS: (bank_code: string, account_number: string) =>
      `/payments/validate/${bank_code}/${account_number}`,
    TIN_VERIFICATION: (tin: string) => `/verify/tin/${tin}`,
    CAC_VERIFICATION: (cac: string) => `/verify/cac/${cac}`,
    REQUEST_OTP: "/auth/otp/request",
  },

  permissions: {
    GET_ALL_PERMISSIONS: "/permissions",
    GET_CURRENT_USER_PERMISSIONS: "/permissions/me",
    UPDATE_STAFF_PERMISSION: (permissionId: string) =>
      `/permissions/staff/${permissionId}`,
    UPDATE_ADMIN_PERMISSION: (permissionId: string) =>
      `/permissions/admin/${permissionId}`,
    UPDATE_PERMISSION: (permissionId: string) => `/permissions/${permissionId}`,
  },

  staffRoles: {
    GET_ALL_ROLES: "/staff-roles",
    CREATE_ROLE: "/staff-roles",
    UPDATE_ROLE: (id: string) => `/staff-roles/${id}`,
    DELETE_ROLE: (id: string) => `/staff-roles/${id}`,
  },

  notification: {
    ALL_NOTIFICATION: "/notifications",
    MARK_NOTIFICATION: (notification_id: string) =>
      `/notifications/${notification_id}/read`,
  },

  taxes: {
    LIST_MERCHANT_TAXES: (merchant_id: string) =>
      `/merchants/${merchant_id}/tax`,
    MERCHANT_TAX_SUMMARY: (merchant_id: string) =>
      `/merchants/${merchant_id}/tax/summary`,
    TAX_DETAILS: (merchant_id: string, tax_id: string) =>
      `/merchants/${merchant_id}/tax/${tax_id}`,
    PAY_TAX: (merchant_id: string, tax_id: string) =>
      `/merchants/${merchant_id}/tax/${tax_id}/pay`,
    MERCHANT_TAX_TYPE: (merchant_id: string) =>
      `/merchants/${merchant_id}/tax/types`,
  },

  payments: {
    WALLET_FUNDING_HISTORY: "/payments/wallet-history",
    PROCESS_PAYMENT: "/payments",
  },

  dashBoard: {
    MERCHANT_DASHBOARD: (merchant_id: string) =>
      `/merchants/${merchant_id}/dashboard`,
  },

  products: {
    GET_ALL_PRODUCTS_OF_SINGLE_MERCHANT: (merchant_id: string) =>
      `/merchants/${merchant_id}/products/`,
    GET_SINGLE_MERCHANT_PRODUCT: ({
      merchant_id,
      product_id,
    }: {
      merchant_id: string;
      product_id: string;
    }) => `/merchants/${merchant_id}/products/${product_id}`,
    CREATE_NEW_PRODUCTS: (merchant_id: string) =>
      `/merchants/${merchant_id}/products/`,
    CREATE_BULK_PRODUCTS: (merchant_id: string) =>
      `/merchants/${merchant_id}/products/bulk`,
    UPDATE_PRODUCT_OF_A_MERCHANT: (merchant_id: string, product_id: string) =>
      `/merchants/${merchant_id}/products/${product_id}`,
    DELETE_SINGLE_MERCHANT_PRODUCT: ({
      merchant_id,
      product_id,
    }: {
      merchant_id: string;
      product_id: string;
    }) => `/merchants/${merchant_id}/products/${product_id}`,
    CATEGORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/products/category`,
    CREATE_CATEGORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/products/category`,
    DELETE_CATEGORY: ({
      merchant_id,
      cat_id,
    }: {
      merchant_id: string;
      cat_id: string;
    }) => `/merchants/${merchant_id}/products/category/${cat_id}`, // Subcategory endpoints
    DELETE_SUB_CATEGORY: ({
      merchant_id,
      cat_id,
      sub_cat_id,
    }: {
      merchant_id: string;
      cat_id: string;
      sub_cat_id: string;
    }) =>
      `/merchants/${merchant_id}/products/category/${cat_id}/subcategories/${sub_cat_id}`, // Subcategory endpoints
    CREATE_SUB_CATEGORY: (merchant_id: string, category_id: string) =>
      `/merchants/${merchant_id}/products/category/${category_id}/subcategories`,
    GET_SUB_CATEGORIES: (merchant_id: string, category_id: string) =>
      `/merchants/${merchant_id}/products/category/${category_id}/subcategories`,
    UNIVERSAL_CATEGORIES: "categories",
  },

  merchantStaff: {
    STAFF: (merchant_id: string) => `/merchants/${merchant_id}/staff`,
    STAFF_ATTENDANCE_HISTORY: (staffId: string) =>
      `/merchant/staff/attendance/${staffId}`,
    UPDATE_STAFF_ATTENDANCE: (
      staffId: string,
      merchant_id: string,
      attendance_id: number,
    ) =>
      `/merchants/${merchant_id}/staff/${staffId}/attendance/status/${attendance_id}`,
    UPDATE_STAFF_LEAVE_STATUS: (staffId: string, merchant_id: string) =>
      `/merchants/${merchant_id}/staff/${staffId}/leave-status`,
    UPDATE_ACTIVE_STATUS: (staffId: string, merchant_id: string) =>
      `/merchants/${merchant_id}/staff/${staffId}/active-status`,
    GET_SINGLE_STAFF: (staffId: string, merchant_id: string) =>
      `/merchants/${merchant_id}/staff/${staffId}`,
    UPDATE_STAFF_SALARY: "/merchant/staff/salary",
    UPDATE_STAFF_PAYMENT: (staffId: string, merchant_id: string) =>
      `/merchants/${merchant_id}/staff/${staffId}/payment`,
    STAFF_PAYMENT_HISTORY: (staffId: string) =>
      `/merchant/staff/payment/${staffId}`,
    ASSIGN_SHIFT: "/merchant/staff/shift",
    STAFF_SHIFT_HISTORY: (staffId: string) =>
      `/merchant/staff/shift/${staffId}`,
    TASK: (merchant_id: string) => `/merchants/${merchant_id}/tasks`,
    SINGLE_TASK: (taskId: string, merchant_id: string) =>
      `/merchants/${merchant_id}/tasks/${taskId}`,
    TASK_STATUS: (merchant_id: string, taskId: string) =>
      `/merchants/${merchant_id}/tasks/${taskId}/status`,
    QUICK_ADD_STAFF: (merchant_id: string) =>
      `/merchants/${merchant_id}/staff/quick-add/`,
    GET_STAFF_ATTENDANCE: (staffId: string) => `/staff/attendance/${staffId}`,
    GET_STAFF_PAYMENT: (staffId: string) => `/staff/payment/${staffId}`,
    GET_STAFF_SHIFT: (staffId: string) => `/staff/shift/${staffId}`,
    INVITE_STAFF: (merchant_id: string) =>
      `/merchants/${merchant_id}/staff/invite`,
    COMPLETE_SETUP: "/merchants/staff/complete_staff_setup",
  },

  staffPerformance: {
    REVIEW: (merchant_id: string) => `/merchants/${merchant_id}/reviews`,
    SINGLE_REVIEW: (merchant_id: string, review_id: string) =>
      `/merchants/${merchant_id}/reviews/${review_id}`,
  },

  inventory: {
    GET_ALL_INVENTORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/inventory`,
    SINGLE_INVENTORY_ITEM: ({
      merchant_id,
      inventory_id,
    }: {
      merchant_id: string;
      inventory_id: string;
    }) => `/merchants/${merchant_id}/inventory/${inventory_id}`,
    CREATE_INVENTORY_ITEM: (merchant_id: string) =>
      `/merchants/${merchant_id}/inventory`,
    UPDATE_INVENTORY_ITEM: (merchant_id: string, inventory_id: string) =>
      `/merchants/${merchant_id}/inventory/${inventory_id}`,
    GET_INVENTORY_SUMMARY: (merchant_id: string) =>
      `/merchants/${merchant_id}/inventory/summary`,

    DELETE_INVENTORY_ITEM: ({
      merchant_id,
      inventory_id,
    }: {
      merchant_id: string;
      inventory_id: string;
    }) => `/merchants/${merchant_id}/inventory/${inventory_id}`,
    CATEGORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/inventory/category`,
    CREATE_CATEGORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/inventory/category`,
    UPDATE_CATEGORY: (merchant_id: string, cat_id: string) =>
      `/merchants/${merchant_id}/inventory/category/${cat_id}`,
    DELETE_CATEGORY: ({
      merchant_id,
      cat_id,
    }: {
      merchant_id: string;
      cat_id: string;
    }) => `/merchants/${merchant_id}/inventory/category/${cat_id}`,
    TRANSFER_INVENTORY_ITEM: (merchant_id: string) =>
      `merchants/${merchant_id}/warehouse/transfer`,
  },

  order: {
    GET_ALL_ORDERS: (merchant_id: string) =>
      `/merchants/${merchant_id}/orders/`,
    GET_ALL_INVOICES: (merchant_id: string) =>
      `/merchants/${merchant_id}/orders/invoices`,
    GET_INVOICE_SUMMARY: (merchant_id: string) =>
      `/merchants/${merchant_id}/orders/summary`,
    GET_ORDER_DETAILS: ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => `/merchants/${merchant_id}/orders/${order_id}`,
    CREATE_ORDERS: (merchant_id: string) => `/merchants/${merchant_id}/orders`,
    ORDER_SUMMARY: (merchant_id: string) =>
      `/merchants/${merchant_id}/orders/summary`,
    DELETE_ORDER: ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => `/merchants/${merchant_id}/orders/${order_id}`,
    UPDATE_ORDER_STATUS: ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => `/merchants/${merchant_id}/orders/${order_id}/status`,
    PROCESS_PAYMENT: ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => `/merchants/${merchant_id}/orders/${order_id}/payment`,
    ORDER_INVOICE: ({
      merchant_id,
      order_id,
    }: {
      merchant_id: string;
      order_id: string;
    }) => `/merchants/${merchant_id}/orders/${order_id}/invoice`,
  },

  user: {
    MY_PROFILE: "/users/me",
    UPDATE_PROFILE: "/users/profile",
    MY_BUSINESS: (merchant_id: string) => `/merchants/${merchant_id}`,
  },

  reservation: {
    RESERVATIONS: (merchant_id: string) =>
      `/merchants/${merchant_id}/reservations`,
    RESERVABLES: (merchant_id: string) =>
      `/merchants/${merchant_id}/reservables`,
  },

  analytics: {
    GET_AI_ANALYTICS: (analysis_id: string) => `/ai-analytics/${analysis_id}`,
    GET_ALL_AI_ANALYTICS: `/ai-analytics/`,
    CREATE_AI_ANALYTICS: `/ai-analytics/`,
  },

  logistics: {
    SUBSCRIBE: (merchant_id: string, logistics_id: string) =>
      `/merchants/${merchant_id}/logistics/${logistics_id}/subscribe`,

    UNSUBSCRIBE: (merchantId: string, logisticsId: string) =>
      `/merchants/${merchantId}/logistics/${logisticsId}/unsubscribe`,

    FETCH_SUBSCRIBED_LOGISTICS: (merchant_id: string) =>
      `/merchants/${merchant_id}/logistics/`,
  },

  services: {
    CATEGORY: (merchant_id: string) =>
      `/merchants/${merchant_id}/services/category`,
    SINGLE_CATEGORY: (merchant_id: string, category_id: string) =>
      `/merchants/${merchant_id}/services/category/${category_id}`,
    SERVICE_OPTIONS: (merchant_id: string, category_id: string) =>
      `/merchants/${merchant_id}/services/category/${category_id}/options`,
    SINGLE_OPTION: (
      merchant_id: string,
      category_id: string,
      option_id: string,
    ) =>
      `/merchants/${merchant_id}/services/category/${category_id}/options/${option_id}`,
    GENERATE_SERVICE_ID: (merchant_id: string) =>
      `/merchants/${merchant_id}/services/generate_id`,
    SERVICES: (merchant_id: string) => `/merchants/${merchant_id}/services/`,
    SINGLE_SERVICE: (merchant_id: string, service_id: string) =>
      `/merchants/${merchant_id}/services/${service_id}`,
    SERVICE_REQUESTS: (merchant_id: string) =>
      `/merchants/${merchant_id}/services-request`,
    SINGLE_SERVICE_REQUEST: (merchant_id: string, request_id: string) =>
      `/merchants/${merchant_id}/services-request/${request_id}`,
    CUSTOMER_SERVICE_REQUEST: (merchant_id: string) =>
      `/merchants/${merchant_id}/services-request/customer`,
  },

  staffAccess: {
    GET_ALL_STAFF_ACCESS: "/staff-access",
    UPDATE_STAFF_ACCESS: (id: string) => `/staff-access/${id}`,
    DELETE_STAFF_ACCESS: (id: string) => `/staff-access/${id}`,
  },
};
