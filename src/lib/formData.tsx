import { atom } from "jotai";

export interface BankErrors {
  account_name?: string;
  account_number?: string;
  bank?: {
    name: string;
    code: string;
  };
}
export interface BankData {
  account_name: string;
  account_number: string;
  bank: {
    name: string;
    code: string;
  };
}

interface ServiceData {
  product_category: string | number;
  name: string | number;
  description: string | number;
  quantity: number;
  price: string | number;
  discount: string | number;
}

export interface ServiceDataErrors {
  product_category: string | number;
  name: string | number;
  description: string | number;
  quantity: number;
  price: string | number;
  discount: string | number;
}
interface WorkDays {
  day_from: string | number;
  day_to: string | number;
  open_time: string | number;
  close_time: string | number;
}
interface WorkDaysErrors {
  day_from: string | number;
  day_to: string | number;
  open_time: string | number;
  close_time: string | number;
}

export interface FormErrors {
  account_details?: BankErrors[];
  name?: string;
  business_owner_name?: string;
  category?: string;
  tin_category: string;
  location?: string;
  cac?: string;
  tin?: string;
  address?: string;
  phone_number?: string;
  business_phone?: string;
  work_period: WorkDaysErrors;
  number_of_staff?: string;
  nin: string;
  bvn: string;
  // products: ServiceDataErrors[];
}
