import { atom } from "jotai";

export interface BankErrors {
  accountName?: string;
  accountNumber?: string;
  selectBank?: string;
}
interface BankData {
  accountName: string;
  accountNumber: string;
  selectBank: string;
}

interface ServiceData {
  productCategory: string | number;
  productName: string | number;
  itemsDescription: string | number;
  quantityOfProduct: number;
  pricePerRate: string | number;
  discountedPrice: string | number;
}

export interface ServiceDataErrors {
  productCategory: string | number;
  productName: string | number;
  itemsDescription: string | number;
  quantityOfProduct: number;
  pricePerRate: string | number;
  discountedPrice: string | number;
}
export interface OnboardingFormData {
  businessName: string | number;
  businessOwnersName: string | number;
  merchantCategory: string | number;
  merchantLocation: string | number;
  CAC: string | number;
  TIN: string | number;
  homeAddress: string | number;
  phoneNumber: string | number;
  businessPhoneNumber: string | number;
  banks: BankData[];
  workingDaysFrom: string | number;
  workingDaysTo: string | number;
  openingTimeFrom: string | number;
  openingTimeTo: string | number;
  NumberOfEmployee: string | number;
  services: ServiceData[];
}

export interface FormErrors {
  banks?: BankErrors[];
  businessName?: string;
  businessOwnersName?: string;
  merchantCategory?: string;
  merchantLocation?: string;
  CAC?: string;
  TIN?: string;
  homeAddress?: string;
  phoneNumber?: string;
  businessPhoneNumber?: string;
  workingDaysFrom?: string;
  workingDaysTo?: string;
  openingTimeFrom?: string;
  openingTimeTo?: string;
  NumberOfEmployee?: string;
  services: ServiceDataErrors[];
}

const initialFormData: OnboardingFormData = {
  businessName: "",
  merchantCategory: "",
  merchantLocation: "",
  CAC: "",
  TIN: "",
  businessOwnersName: "",
  homeAddress: "",
  phoneNumber: "",
  businessPhoneNumber: "",
  banks: [{ accountName: "", accountNumber: "", selectBank: "" }],
  workingDaysFrom: "",
  workingDaysTo: "",
  openingTimeFrom: "",
  openingTimeTo: "",
  NumberOfEmployee: "",
  services: [
    {
      productCategory: "",
      productName: "",
      itemsDescription: "",
      quantityOfProduct: 0,
      pricePerRate: "",
      discountedPrice: "",
    },
  ],
};

export const formDataAtom = atom<OnboardingFormData>(initialFormData);
