import { OnboardingFormData } from "@/src/utils/formData";
import { useFormikContext } from "formik";
import Image from "next/image";
import plus from "../../../public/onboardingIcons/plus.svg";
import successTick from "../../../public/onboardingIcons/successTick.svg";
import {
  AddButton,
  OperatorButton,
  PrimaryButton,
} from "../../components/button/button";
import { PrimaryInput } from "../../components/inputs/input";

import Select from "@/src/components/select/select";
import { OnboardingCard } from "../../components/statCards/onBoardingCard";
import {
  bankOptions,
  CategoryOfProduct,
  closingTime,
  NumberOfEmployee,
  openingTime,
  options,
} from "../../utils/mockdata";

type Props = {};

export const OnBoardingForm1 = (props: Props) => {
  const { values, handleChange, handleBlur, errors, touched } =
    useFormikContext<OnboardingFormData>();

  return (
    <div className="flex flex-col p-3 items-center  relative font-manrope ">
      <p className="text-[#D0342C] text-center my-4 text-[20px] leading-[27px] font-bold">
        Please note that once you start the onboarding process you will need to
        finish to be fully onboarded and avoid penalties
      </p>
      <div className="h-full flex-row items-start w-full justify-start gap-3  flex">
        <div className="flex flex-col items-start  h-full w-full">
          <div className="w-full h-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text"
              value={values.businessName}
              label="Name Of Business"
              placeholder="Enter Business Name"
              name="businessName"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.businessName && errors.businessName && (
              <div className="text-[#D0342C] font-[400] text-[14px] ">
                {errors.businessName}
              </div>
            )}
          </div>

          <div className="w-full h-full flex-col flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              variant="coloured"
              value={values.merchantCategory}
              label="Merchant Category"
              placeholder="Select Mechant category"
              options={options}
              name="merchantCategory"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.merchantCategory && errors.merchantCategory && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.merchantCategory}
              </div>
            )}
          </div>

          <div className="w-full h-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="text/number"
              variant="coloured"
              label="Mechant Location"
              value={values.merchantLocation}
              placeholder="Enter Merchant Location"
              name="merchantLocation"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.merchantLocation && errors.merchantLocation && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.merchantLocation}
              </div>
            )}
          </div>

          <div className="w-full h-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="number"
              variant="coloured"
              label="CAC Number"
              value={values.CAC}
              placeholder="Enter CAC Number"
              name={"CAC"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.CAC && errors.CAC && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.CAC}
              </div>
            )}
          </div>

          <div className="w-full flex-col h-full flex">
            <PrimaryInput
              size="lg"
              type="text/number"
              value={values.TIN}
              variant="coloured"
              label="Tax Identification Number (TIN)"
              placeholder="Enter Tax Identification Number"
              name={"TIN"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.TIN && errors.TIN && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.TIN}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col h-full items-start  w-full">
          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              value={values.businessOwnersName}
              variant="coloured"
              label="Business Owners Name"
              placeholder="Enter Business Owners Name"
              name={"businessOwnersName"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.businessOwnersName && errors.businessOwnersName && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.businessOwnersName}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text/number"
              value={values.homeAddress}
              label="Home Address"
              placeholder="Enter Home Address"
              name={"homeAddress"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.homeAddress && errors.homeAddress && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.homeAddress}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              value={values.phoneNumber}
              variant="coloured"
              type="number"
              label="Phone Number"
              placeholder="Enter Phone Number"
              name={"phoneNumber"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.phoneNumber && errors.phoneNumber && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.phoneNumber}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="phone"
              value={values.businessPhoneNumber}
              variant="coloured"
              label="Business Phone Number"
              placeholder="Enter Business Phone Number"
              name={"businessPhoneNumber"}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.businessPhoneNumber && errors.businessPhoneNumber && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.businessPhoneNumber}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const OnboardingForm2 = (props: Props) => {
  const { values, handleChange, handleBlur, errors, touched } =
    useFormikContext<OnboardingFormData>();

  return (
    <div className="flex font-manrope flex-col justify-start items-start w-full h-full">
      <div className="flex p-3 flex-col h-full items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-bold text-[#050404] text-[20px] leading-[27.31px]">
          Business Account Details
        </p>
        <div className="flex flex-row items-start gap-3 h-full w-full">
          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="text/number"
              value={values.accountName}
              variant="coloured"
              label="Account Name"
              placeholder="Enter Account Name"
              name={"accountName"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.accountName && errors.accountName && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.accountName}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="number"
              value={values.accountNumber}
              variant="coloured"
              label="Account Number"
              placeholder="Enter Account Number"
              name={"accountNumber"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.accountNumber && errors.accountNumber && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.accountNumber}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-row justify-end  w-full items-end  gap-3 ">
          <div className="w-full flex-col flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              value={values.selectBank}
              variant="coloured"
              type="text"
              name="workingDaysFrom"
              label="Select Bank"
              placeholder="Select Bank"
              options={bankOptions}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.selectBank && errors.selectBank && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.selectBank}
              </div>
            )}
          </div>

          <AddButton>
            <div className="flex flex-row w-full gap-3">
              <Image src={plus} alt="plus" /> Add Another Bank
            </div>
          </AddButton>
        </div>
      </div>
      <div className="flex p-3 flex-col items-start justify-start w-full ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Business Working Days
        </p>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              type="text/number"
              value={values.workingDaysFrom}
              variant="coloured"
              label="Days (from)"
              placeholder="Monday"
              name="workingDaysFrom"
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.workingDaysFrom && errors.workingDaysFrom && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.workingDaysFrom}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text/number"
              value={values.workingDaysTo}
              label="Days (To)"
              placeholder="Friday"
              name="workingDaysTo"
            />
            {touched.workingDaysTo && errors.workingDaysTo && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.workingDaysTo}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-row items-start gap-3  h-auto w-full">
          <div className="w-full flex-col flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              variant="coloured"
              label="Opening Time"
              placeholder="Select Category"
              type="text/number"
              name="openingTimeFrom"
              value={values.openingTimeFrom}
              options={openingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.openingTimeFrom && errors.openingTimeFrom && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.openingTimeFrom}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              variant="coloured"
              name="openingTimeTo"
              label="Closing Time"
              placeholder="Select Category"
              type="text/number"
              value={values.openingTimeTo}
              options={closingTime}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.openingTimeTo && errors.openingTimeTo && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.openingTimeTo}
              </div>
            )}
          </div>
        </div>
        <div className="w-full items-start flex flex-col">
          <div className="w-full flex-col flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              variant="coloured"
              name="NumberOfEmployee"
              label="Number of employee (Staff)"
              placeholder="88 Staff"
              options={NumberOfEmployee}
              type="text/number"
              value={values.NumberOfEmployee}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.NumberOfEmployee && errors.NumberOfEmployee && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.NumberOfEmployee}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex p-3 flex-col items-start justify-start w-full  ">
        <p className="w-full text-start items-start my-3 font-manrope font-[700] text-[#050404] text-[20px] leading-[27.31px]">
          Product /Service Details
        </p>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              label="Product/Service Name"
              placeholder="Monday"
              type="text"
              value={values.workingDaysFrom}
              name="workingDaysFrom"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.workingDaysFrom && errors.workingDaysFrom && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.workingDaysFrom}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              label="Item Description"
              placeholder="Friday"
              type="text"
              value={values.itemsDescription}
              name="itemsDescription"
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.itemsDescription && errors.itemsDescription && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.itemsDescription}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-row items-end justify-end w-full gap-3 ">
          <div className="w-full flex-col flex-[50%] flex">
            <Select
              onSelect={(option) => {
                handleChange({
                  target: { name: "merchantCategory", value: option },
                });
              }}
              variant="coloured"
              label="Category of Product/ Service"
              placeholder="Select Category"
              type="text"
              name="productCategory"
              value={values.productCategory}
              options={CategoryOfProduct}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.productCategory && errors.productCategory && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.productCategory}
              </div>
            )}
          </div>

          <div className="flex  flex-col items-start">
            <p className="font-400 text-[15px] leading-[22.4px] mb-3  text-text-black">
              Quantity (Number of Product/Services available)
            </p>

            <div className="w-full flex-col flex">
              <div className="flex flex-row mb-2">
                <OperatorButton variant="transparent">-</OperatorButton>
                <input
                  type="number"
                  name="quantityOfProduct"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.quantityOfProduct}
                  className=" w-[20px] h-[48px] border-y border-y-gray shadow-sm bg-white text-gray "
                />
                <OperatorButton variant="green">+</OperatorButton>
              </div>

              {touched.quantityOfProduct && errors.quantityOfProduct && (
                <div className="text-[#D0342C] font-[400] text-[14px]">
                  {errors.quantityOfProduct}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-row items-start gap-3 h-auto w-full">
          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text/number"
              value={values.pricePerRate}
              label="Price/Rate (per item in naira)"
              placeholder="Enter Price/ Rate"
              name="pricePerRate"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.pricePerRate && errors.pricePerRate && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.pricePerRate}
              </div>
            )}
          </div>

          <div className="w-full flex-col flex">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text/number"
              value={values.discountedPrice}
              label="DIscounted Price/Rate (per item in NAira)"
              placeholder="Enter Price/ Rate"
              name="discountedPrice"
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.discountedPrice && errors.discountedPrice && (
              <div className="text-[#D0342C] font-[400] text-[14px]">
                {errors.discountedPrice}
              </div>
            )}
          </div>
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

export const OnBoardingSuccess = (props: Props) => {
  return (
    <div className="flex flex-col h-full  font-manrope justify-center items-center w-full">
      <div
        className="flex flex-col h-full w-full items-center my-6"
        style={{ margin: "5rem 0rem 2rem 0rem" }}
      >
        <Image src={successTick} alt="" className="w-[105px] h-[105px]" />
      </div>

      <span
        className="h-[56px] text-[32px] mb-5 gap-2 text-green font-bold leading-[44px]"
        style={{ margin: "2rem 0rem 3rem 0rem" }}
      >
        Congratulations
        <span className="h-[56px] text-[40px] font-bold leading-[56px]">
          AYZ MALL
        </span>
      </span>

      <div className="w-[994px] flex flex-col items-center ">
        <p className="text-text-black leading-[36px] text-[24px] font-[500]">
          You have been successfully onboarded, your TIN ID with your green
          certificate has been sent to your email
        </p>
        <p className="text-green font-bold text-[32px] leading-[44.8]">
          TIN ID - 1965387024
        </p>
      </div>

      <div
        className="flex flex-col my-5 w-fit "
        style={{ margin: "5rem 0rem 3rem 0rem" }}
      >
        <PrimaryButton variant="transparent">Choose Package</PrimaryButton>
      </div>

      <div
        className="flex flex-row w-full justify-center items-center "
        style={{ gap: "4rem" }}
      >
        <OnboardingCard
          featureText="This includes a simpler versions of:"
          title="Basic/Simple ERP Package"
          text="A Simpler versions of the ERP for a small scale business,with a maximun of 30 staff"
        />
        <OnboardingCard
          featureText="This includes a Larger versions of:"
          title="Premium/Large ERP Package"
          text="A Large versions of the ERP for a Large scale business, with 30 staff and above"
        />
      </div>
    </div>
  );
};
