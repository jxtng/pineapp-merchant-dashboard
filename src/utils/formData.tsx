import { atom } from "jotai";

export interface BankErrors {
  account_name?: string;
  account_number?: string;
  bank?: string;
}
interface BankData {
  account_name: string;
  account_number: string;
  bank: string;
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
  day_from: string|number,
    day_to: string|number,
    open_time: string|number,
    close_time: string|number
}
interface WorkDaysErrors {
  day_from: string|number,
    day_to: string|number,
    open_time: string|number,
    close_time: string|number
}

export interface OnboardingFormData {
  name: string | number;
  business_owners_name: string | number;
  category: string | number;
  location: string | number;
  cac: string | number;
  tin: string | number;
  home_address: string | number;
  phone_number: string | number;
  business_phone: string | number;
  account_details: BankData[];
  work_period: WorkDays;
  employee: string | number;
  products: ServiceData[];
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
  businessName?: string;
  business_owners_name?: string;
  category?: string;
  location?: string;
  cac?: string;
  tin?: string;
  home_address?: string;
  phone_number?: string;
  business_phone?: string;
  work_period: WorkDaysErrors;
  employee?: string;
  products: ServiceDataErrors[];
}

const initialFormData: OnboardingFormData = {
  name: "",
  category: "",
  location: "",
  cac: "",
  tin: "",
  business_owners_name: "",
  home_address: "",
  phone_number: "",
  business_phone: "",
  account_details: [{ account_name: "", account_number: "", bank: "" }],
  work_period: {
    day_from: "",
    day_to: "",
    open_time: "",
    close_time: "",
  },

  employee: "",
  products: [
    {
      product_category: "",
      name: "",
      description: "",
      quantity: 0,
      price: "",
      discount: "",
    },
  ],
};

export const formDataAtom = atom<OnboardingFormData>(initialFormData);


