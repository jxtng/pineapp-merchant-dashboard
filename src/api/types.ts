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

export type OnBoardingResponse = {
  message: string;
  data: {};
};

export type StaffQuerries = {
  createStaff: {
    payload: {
      phone_number: string;
      image:string;
      address: string;
      name: string;
      email: string;
      salary: number;
      details: string;
      role: string;
      shift: {
        day: string;
        start_time: string;
        close_time: string;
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
