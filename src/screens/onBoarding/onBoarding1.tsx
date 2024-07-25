import React from "react";
import { PrimaryInput } from "../../components/inputs/input";
import { PrimarySelection } from "../../components/inputs/select";
import { bankOptions } from "./data";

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
        <div className="flex flex-row items-start gap-3  h-auto w-full">
          <PrimarySelection
            variant="plain"
            label="Select Bank"
            placeholder="Select Bank"
            options={bankOptions}
          />
          <PrimaryInput
            variant="plain"
            label="Name Of Business"
            placeholder="Enter Business Name"
          />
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
            options={bankOptions}
          />
          <PrimarySelection
            variant="plain"
            label="Closing Time"
            placeholder="Select Category"
            options={bankOptions}
          />
        </div>
        <div className="w-full items-start flex flex-col">
          <PrimarySelection
            variant="plain"
            label="Number of employee (Staff)"
            placeholder="88 Staff"
            options={bankOptions}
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
            options={bankOptions}
          />
          <PrimarySelection
            variant="plain"
            label="Closing Time"
            placeholder="Select Category"
            options={bankOptions}
          />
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
      </div>
    </div>
  );
};
