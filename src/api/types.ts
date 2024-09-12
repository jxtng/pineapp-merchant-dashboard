export type RegisterPayload = {
  merchant_category?: string;
  phone_number: string;
  password: string;
  confirmPassword: string;
};
export type LoginPayload = {
  phone_number: string;
  password: string;
};
export type resPayload = {
  message: string;
};
export type LoginResponse = {
  message: string;
  data: {
    token: string;
  };
};
export type StaffUserPayloadData = {
  name?: string;
  address?: string;
  image?: string;
  email?: string;
  phone_number?: string;
};
export type FormatedUpdateStaffPayload = {
  user?: StaffUserPayloadData;
  role?: string;
  salary?: number;
  shifts?: any[];
  details?: string;
};
export type OnBoardingResponse = {
  message: string;
  data: {};
};

export type StaffQuerries = {
  createStaff: {
    payload: {
      phone_number?: string;
      image?: string;
      address?: string;
      name?: string;
      email?: string;
      salary?: number;
      details?: string;
      role?: string;
      shifts?: {
        day: string;
        start_time: string;
        end_time: string;
      }[];
    };

    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
  staffShift: {
    payload: {
      shiftId: string;
      shiftRecord: {
        day: string;
        start_time: string;
        end_time: string;
      }[];
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
  payStaff: {
    payload: {
      staffId: string;
      salary: string;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
  updateStaffSalary: {
    payload: {
      staffId: string;
      salary: string;
    };
    response: { success: boolean; message: string; data: any };
  };
  staffActiveStatus: {
    payload: { staffId: string; isActive: boolean };
    response: { success: boolean; message: string; data: any };
  };
  staffLeaveStatus: {
    payload: { staffId: string; isOnLeave: boolean };
    response: { success: boolean; message: string; data: any };
  };
  recordStaffAttendance: {
    payload: { staffId: string; status: string };
    response: { success: boolean; message: string; data: any };
  };
};

export type MerchantProductQueries = {
  product: {
    payload: {
      name: string;
      description: string;
      merchant: string;
      inventory: number;
      // stock_available: number;
      price: number;
      image: string;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
  category: {
    payload: {
      name: string;
      icon: any;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
};

export type InventoryQueryTypes = {
  inventory: {
    payload: {
      image: string;
      name: string;
      category: string[];
      price: number;
      availability: boolean;
      rating: number;
      expected_revenue: number;
      inventory: number;
      description: string;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };

  inventoryCategory: {
    payload: {
      name: string;
      icon: any;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
};

export type OrderQueryTypes = {
  order: {
    payload: {
      customer_name: string;
      items: [
        {
          qty: number;
          name: string;
          price: number;
          id: string;
        }
      ];
      sub_total: number;
      tax: number;
      discount: number;
      tax_percent: number;
      total: number;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
};

export type ProductQueryTypes = {
  product: {
    payload: {
      name: string;
      description: string;
      merchant: string;
      inventory: number;
      stock_available: number;
      price: number;
      image: string;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
};

export type MechantCategoryTypes = {
  payload: {
    name: string;
    tax_percentage: number;
    id?: number;
  };
  response: {
    success: boolean;
    message: string;
    data: any;
  };
};
