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

export interface OnboardingFormData {
  name: string;
  business_owner_name: string;
  category: string;
  tin_category: string | number;
  location: string;
  cac: string;
  tin: string;
  address: string;
  phone_number: string;
  business_phone: string;
  business_email: string;
  account_details: BankData[];
  work_period: WorkDays;
  number_of_staff: string;
  bvn: string;
  nin: string;
}

// curl --request POST \
//   --url https://purchase-tax-backend-c4ab.onrender.com/api/v1/merchants \
//   --header 'Content-Type: application/json' \
//   --data '{
//   "name": "",
//   "category": "",
//   "location": "",
//   "cac": "",
//   "tin": "",
//   "business_phone": "",
//   "business_email": "",
//   "account_details": [
//     {
//       "account_name": "",
//       "bank": "",
//       "account_number": 1
//     }
//   ],
//   "work_period": {
//     "day_from": "",
//     "day_to": "",
//     "open_time": "",
//     "close_time": ""
//   },
//   "products": [
//     {
//       "name": "",
//       "_id": ""
//     }
//   ]
// }'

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

const initialFormData: OnboardingFormData = {
  name: "",
  category: "",
  tin_category: "",
  location: "",
  cac: "",
  tin: "",
  bvn: "",
  nin: "",
  business_email: "",
  business_owner_name: "",
  address: "",
  phone_number: "",
  business_phone: "",
  account_details: [
    {
      account_name: "",
      account_number: "",
      bank: {
        name: "",
        code: "",
      },
    },
  ],
  work_period: {
    day_from: "",
    day_to: "",
    open_time: "",
    close_time: "",
  },
  number_of_staff: "",
};

export const formDataAtom = atom<OnboardingFormData>(initialFormData);
