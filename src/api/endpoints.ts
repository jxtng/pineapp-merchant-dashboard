export const APIEndpoints = {
  auth: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    VERIFY: '/auth/verify',
    MERCHANTS: '/merchants',
    MERCHANT_CATEGORY: '/merchants/category',
    BANK_LIST: "/payments/banks",
    BANK_DETAILS: (bank_code: string, account_number: string) => `/payments/validate/${bank_code}/${account_number}`
  },

  merchants: {
  },

  merchantStaff: {
    CREATE_STAFF: '/merchant/staff',
    STAFF_ATTENDANCE_HISTORY: (staffId: string) => `/merchant/staff/attendance/${staffId}`,
    GET_ALL_STAFF: '/merchant/staff',
    UPDATE_STAFF_ATTENDANCE: '/merchant/staff/attendance',
    MERCHANT_LEAVE_STATUS: '/merchant/staff/leave-status',
    LEAVE_STATUS: '/merchant/staff/active-status',
    GET_SINGLE_MERCHANT: (staffId: string)=> `/merchant/staff/${staffId}`,
    UPDATE_STAFF_SALARY: '/merchant/staff/salary',
    STAFF_PAYMENT: '/merchant/staff/payment',
    STAFF_PAYMENT_HISTORY: (staffId: string)=> `/merchant/staff/payment/${staffId}`,
    ASSIGN_SHIFT: '/merchant/staff/shift',
    STAFF_SHIFT_HISTORY:(staffId: string)=> `/merchant/staff/shift/${staffId}`
  }
};
