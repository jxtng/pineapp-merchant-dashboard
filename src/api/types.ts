export type RegisterPayload = {
  merchant_category?: string;
  phone_number: string;
  password: string;
  confirmPassword: string;
  email: string;
};
export interface LoginPayload {
  phone_number?: string;
  email?: string;
  password: string;
}
export type resPayload = {
  message: string;
};
export type LoginResponse = {
  message: string;
  data: {
    token: string;
    is_onboarding_completed: boolean;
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
  data: {
    merchant: {
      _id: string;
      name: string;
      [key: string]: any;
    };
    [key: string]: any;
  };
};

export interface StaffQuerries {
  createStaff: {
    payload: {
      phone_number: string;
      address: string;
      name: string;
      email: string;
      salary: number;
      details: string;
      image: string;
      image_key: string;
      shifts: Array<{
        day: string;
        start_time: string;
        end_time: string;
      }>;
      role: string;
      account_details: {
        account_name: string;
        bank: {
          name: string;
          code: string;
        };
        account_number: string;
      };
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
    payload: { staffId: string; status: string; attendance_id: number };
    response: { success: boolean; message: string; data: any };
  };
}

export type MerchantProductQueries = {
  product: {
    payload: {
      id?: string;
      name: string;
      description: string;
      merchant: string;
      inventory: number;
      category: string[];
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
      tax_category_id: string;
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
      id?: string;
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
      id?: string;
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

export interface OrderItem {
  name: "Testing Product";
  product: "6846eaf3665e22cb15af9725";
  quantity: 2;
  price: 500;
}

export interface Order {
  _id: string;
  merchant: string;
  created_by: string;
  staff: string;
  customer_name: string;
  date: string;
  status: string;
  reference: string;
  items: OrderItem[];
  sub_total: number;
  tax: number;
  purchase_tax: number;
  vat: number;
  discount: number;
  take_out_fee: number;
  total: number;
  service_fee: number;
  third_party_delivery_fee: number;
  payment_status: string;
  customer_notes: string;
  internal_notes: string;
  closed_at: string;
  canceled_at: string;
  tableId: string;
  is_takeout: boolean;
  is_3rd_party_delivery: boolean;
}

export type OrderQueryTypes = {
  order: {
    payload: {
      customer_name: string;
      items: [];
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

export type ReservationQueryTypes = {
  reservation: {
    payload: {
      reserved_for: "table" | "room";
      reserved_for_name: string;
      reservable: string;
      start_time: string;
      end_time: string;
      status: string;
      expected_number_of_guests: number;
      third_party_contact: {
        name: string;
        phone_number: string;
      };
      customer_details: {
        title: string;
        full_name: string;
        id_type: string;
        id_number: string;
        phone_number: string;
        email_address: string;
      };
      other_details: string;
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };

  reservationCategory: {
    payload: {
      name: string;
      columns: number;
      type: "room" | "table";
    };
    response: {
      success: boolean;
      message: string;
      data: any;
    };
  };
};

export type AiAnalyticsQueryTypes = {
  analytics: {
    payload: {
      analysis_id?: string; // Optional for new analytics
      pl_statement: string;
      balance_sheet: string;
      monthly_revenue: {
        month: number;
        revenue: number;
        customer_turnover_rate: number;
      }[];
      growth_rate: { value: number; duration: number };
      monthly_expenses: { value: number; duration: number };
      customer_acquisition_cost: { value: number; duration: number };
      customer_lifetime_value: { value: number; duration: number };
      market_size: number;
      potential_risks: string[];
      potential_mitigants: string[];
    };
    response: {
      message: string;
      data: {
        analysis: {
          _id: string;
          merchant: {
            _id: string;
            name: string;
            category: {
              _id: string;
              name: string;
            };
            address: string;
          };
          prediction: {
            growth_predictions: {
              customer_metrics: {
                daily_churn: number;
                improvement_target: string;
              };
              projected_growth: string;
              revenue_range: string;
            };
            kpi_metrics: {
              customer_retention: {
                current: string;
                target: string;
              };
              profit_margin: {
                current: string;
                target: string;
              };
              revenue: {
                current: string;
                projected: string;
              };
            };
            mitigation_strategies: {
              description: string;
              strategy: string;
            }[];
            opportunities: {
              category: string;
              initiatives: string[];
            }[];
            risk_analysis: {
              risk: string;
              impact: string;
              likelihood: string;
              recommendation: string;
            }[];
          };
          createdAt: string;
        };
      };
    };
  };

  growthPredictions: {
    payload: {
      analysis_id: string;
    };
    response: {
      message: string;
      data: {
        growth_predictions: {
          customer_metrics: {
            daily_churn: number;
            improvement_target: string;
          };
          projected_growth: string;
          revenue_range: string;
        };
      };
    };
  };

  kpiMetrics: {
    payload: {
      analysis_id: string;
    };
    response: {
      message: string;
      data: {
        kpi_metrics: {
          customer_retention: {
            current: string;
            target: string;
          };
          profit_margin: {
            current: string;
            target: string;
          };
          revenue: {
            current: string;
            projected: string;
          };
        };
      };
    };
  };

  riskAnalysis: {
    payload: {
      analysis_id: string;
    };
    response: {
      message: string;
      data: {
        risk_analysis: Array<{
          risk: string;
          impact: string;
          likelihood: string;
          recommendation: string;
        }>;
      };
    };
  };

  mitigationStrategies: {
    payload: {
      analysis_id: string;
    };
    response: {
      message: string;
      data: {
        mitigation_strategies: Array<{
          description: string;
          strategy: string;
        }>;
      };
    };
  };
};

export interface AiAnalyticsResponse {
  message: string;
  data: {
    analysis: {
      _id: string;
      merchant: {
        _id: string;
        name: string;
        category: {
          _id: string;
          name: string;
        };
        address: string;
      };
      prediction: {
        growth_predictions: {
          customer_metrics: {
            daily_churn: number;
            improvement_target: string;
          };
          projected_growth: string;
          revenue_range: string;
        };
        kpi_metrics: {
          customer_retention: {
            current: string;
            target: string;
          };
          profit_margin: {
            current: string;
            target: string;
          };
          revenue: {
            current: string;
            projected: string;
          };
        };
        mitigation_strategies: {
          description: string;
          strategy: string;
        }[];
        opportunities: {
          category: string;
          initiatives: string[];
        }[];
        risk_analysis: {
          risk: string;
          impact: string;
          likelihood: string;
          recommendation: string;
        }[];
      };
      createdAt: string;
    };
  };
}

export type ServiceOption = {
  _id?: string;
  name: string;
  price: number;
};

export type ServiceCategoryType = {
  _id: string;
  merchant: string;
  name: string;
  icon: string;
  description: string;
  options: ServiceOption[];
  createdAt: string;
  updatedAt: string;
};

export type ServiceCategoryResponse = {
  message: string;
  data: {
    category: ServiceCategoryType;
  };
};

export type ServiceCategoriesResponse = {
  message: string;
  data: {
    categories: ServiceCategoryType[];
  };
};

export type ServiceOptionResponse = {
  message: string;
  data: {
    option: ServiceOption;
  };
};

export type StaffRolePermissions = {
  roleManagement: boolean;
  userManagement: boolean;
  admin: {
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
  };
  accounting: {
    dashboard: boolean;
    invoices: boolean;
    wallet: boolean;
    transactions: boolean;
    cashflow: boolean;
    bank: boolean;
    reports: boolean;
    settings: boolean;
  };
  hr: {
    dashboard: boolean;
    salary: boolean;
    staff: boolean;
    documents: boolean;
    learning: boolean;
    self_service: boolean;
    employee_relations: boolean;
    settings: boolean;
  };
  sales: {
    orders: boolean;
    room_reservations: boolean;
    table_reservations: boolean;
  };
  kitchen: {
    kitchen: boolean;
    bar: boolean;
  };
};

export type StaffRole = {
  _id: string;
  name: string;
  merchant: string;
  permissions: StaffRolePermissions;
  createdAt: string;
  updatedAt: string;
};

export type StaffRoleQueryTypes = {
  staffRoles: StaffRole[];
  role: {
    name: string;
    permissions: StaffRolePermissions;
  };
};
