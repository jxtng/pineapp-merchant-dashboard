import { atom } from "jotai";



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
  accountName: string | number;
  accountNumber: string | number;
  selectBank: string | number;
  workingDaysFrom: string | number;
  workingDaysTo: string | number;
  openingTimeFrom: string | number;
  openingTimeTo: string | number;
  NumberOfEmployee: string | number;
  productName: string | number;
  itemsDescription: string | number;
  productCategory: string | number;
  quantityOfProduct: number;
  pricePerRate: string | number;
  discountedPrice: string | number;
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
  accountName: "",
  accountNumber: "",
  selectBank: "",
  workingDaysFrom: "",
  workingDaysTo: "",
  openingTimeFrom: "",
  openingTimeTo: "",
  NumberOfEmployee: "",
  productCategory: "",
  productName: "",
  itemsDescription: "",
  quantityOfProduct: 0,
  pricePerRate: "",
  discountedPrice: "",
};

export const formDataAtom = atom<OnboardingFormData>(initialFormData);