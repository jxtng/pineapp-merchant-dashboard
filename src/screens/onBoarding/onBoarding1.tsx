import Image from "next/image";
import React from "react";
import plus from "../../../public/onboardingIcons/plus.svg";
import { AddButton, OperatorButton } from "../../components/button/button";
import { PrimaryInput } from "../../components/inputs/input";
import { PrimarySelection } from "../../components/inputs/select";
import {
  bankOptions,
  CategoryOfProduct,
  closingTime,
  NumberOfEmployee,
  openingTime,
} from "./data";

type Props = {};

export const OnBoardingForm1 = (props: Props) => {
  const options = [
    { value: "Merchant 1", label: "option 1" },
    { value: "merchant 2", label: " option 2" },
    { value: "merchant 3 ", label: "Option 3" },
  ];
  return (
    <div className="flex p-3 font-manrope flex-row items-start justify-start gap-3 ">
      <div className="flex flex-col items-start  h-auto w-full">
        <PrimaryInput
          variant="plain"
          label="Name Of Business"
          placeholder="Enter Business Name"
        />
        <PrimarySelection
          variant="plain"
          label="Merchant Category"
          placeholder="Select Mechant category"
          options={options}
        />
        <PrimaryInput
          variant="plain"
          label="Mechant Location"
          placeholder="Enter Merchant Location"
        />
        <PrimaryInput
          variant="plain"
          label="CAC Number"
          placeholder="Enter CAC Number"
        />
        <PrimaryInput
          variant="plain"
          label="Tax Identification Number (TIN)"
          placeholder="Enter Tax Identification Number"
        />
      </div>
      <div className="flex flex-col items-start  h-auto w-full">
        <PrimaryInput
          variant="plain"
          label="Business Owners Name"
          placeholder="Enter Business Owners Name"
        />

        <PrimaryInput
          variant="plain"
          label="Home Address"
          placeholder="Enter Home Address"
        />
        <PrimaryInput
          variant="plain"
          label="Phone Number"
          placeholder="Enter Phone Number"
        />
        <PrimaryInput
          variant="plain"
          label="Business Phone Number"
          placeholder="Enter Business Phone Number"
        />
      </div>
    </div>
  );
};

export const OnboardingForm2 = (props: Props) => {
  return (
    <div className="flex font-manrope flex-col items-center w-full h-auto">
      <div className="flex p-3 flex-col items-start justify-start  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Business Account Details
        </p>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <PrimaryInput
            variant="plain"
            label="Account Name"
            placeholder="Enter Account Name"
          />

          <PrimaryInput
            variant="plain"
            label="Account Number"
            placeholder="Enter Account Number"
          />
        </div>
        <div className="flex flex-row  gap-3  h-auto w-full">
          <PrimarySelection
            variant="plain"
            label="Select Bank"
            placeholder="Select Bank"
            options={bankOptions}
          />
          <div className="flex  flex-col mt-3  items-start w-full h-full">
            <AddButton>
              <div className="flex flex-row w-full gap-3">
                <Image src={plus} alt="plus" /> Add Another Bank
              </div>
            </AddButton>
          </div>
        </div>
      </div>
      <div className="flex p-3 flex-col items-start justify-start  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Business Working Days
        </p>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <PrimaryInput
            variant="plain"
            label="Days (from)"
            placeholder="Monday"
          />

          <PrimaryInput
            variant="plain"
            label="Days (To)"
            placeholder="Friday"
          />
        </div>
        <div className="flex flex-row items-start gap-3  h-auto w-full">
          <PrimarySelection
            variant="plain"
            label="Opening Time"
            placeholder="Select Category"
            options={openingTime}
          />
          <PrimarySelection
            variant="plain"
            label="Closing Time"
            placeholder="Select Category"
            options={closingTime}
          />
        </div>
        <div className="w-full items-start flex flex-col">
          <PrimarySelection
            variant="plain"
            label="Number of employee (Staff)"
            placeholder="88 Staff"
            options={NumberOfEmployee}
          />
        </div>
      </div>

      <div className="flex p-3 flex-col items-start justify-start  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Product /Service Details
        </p>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <PrimaryInput
            variant="plain"
            label="Product/Service Name"
            placeholder="Monday"
          />

          <PrimaryInput
            variant="plain"
            label="Item Description"
            placeholder="Friday"
          />
        </div>
        <div className="flex flex-row items-start gap-3  h-auto w-full">
          <PrimarySelection
            variant="plain"
            label="Category of Product/ Service"
            placeholder="Select Category"
            options={CategoryOfProduct}
          />
          <div>
            <p className="font-400 text-[15px] leading-[22.4px]  text-text-black">
              Quantity (Number of Product/Services available)
            </p>
            <div className="flex flex-row w-full mt-3">
              <OperatorButton variant="transparent">-</OperatorButton>
              <input className=" w-[20px] h-[48px] border-y border-y-gray shadow-sm bg-white text-gray " />
              <OperatorButton variant="green">+</OperatorButton>
            </div>
          </div>
        </div>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <PrimaryInput
            variant="plain"
            label="Price/Rate (per item in naira)"
            placeholder="Enter Price/ Rate"
          />

          <PrimaryInput
            variant="plain"
            label="DIscounted Price/Rate (per item in NAira)"
            placeholder="Enter Price/ Rate"
          />
        </div>
        <div className="w-full items-center mt-3 flex flex-col">
          <AddButton>
            <div className="flex flex-row w-full gap-3">
              <Image src={plus} alt="plus" /> Add Another Product/ Service
            </div>
          </AddButton>
        </div>
      </div>
    </div>
  );
};
