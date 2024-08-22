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
  data: {

  };
};

