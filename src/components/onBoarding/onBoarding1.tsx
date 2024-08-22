import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { OnboardingFormData } from "@/src/utils/formData";
import { useFormikContext } from "formik";

type Props = { merchantCategoryOptions: { label: string; value: string }[] };
const dummyData = [
  { label: "Default Category 1", value: "default1" },
  { label: "Default Category 2", value: "default2" },
];
export const OnBoardingForm1 = ({ merchantCategoryOptions }: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();
  const optionsToUse =
    merchantCategoryOptions?.length > 0 ? merchantCategoryOptions : dummyData;

  return (
    <div className=" ">
      <p className="text-[#D0342C] text-center my-2 lg:my-4 text-[12px] lg:text-[20px] leading-[16px] lg:leading-[27px] font-bold">
        Please note that once you start the onboarding process you will need to
        finish to be fully onboarded and avoid penalties
      </p>
      <div className="grid lg:grid-cols-2 gap-3">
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
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessName}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            value={values.businessOwnersName}
            variant="coloured"
            label="Business Owners Name"
            placeholder="Enter Business Owners Name"
            name="businessOwnersName"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.businessOwnersName && errors.businessOwnersName && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessOwnersName}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue("merchantCategory", option.value);
            }}
            variant="coloured"
            value={values?.merchantCategory}
            label="Merchant Category"
            placeholder="Select Merchant category"
            options={optionsToUse}
            //remeber to replace the option to use with the merchantCategoryOptions and ignore optionsToUse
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
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.homeAddress}
            label="Home Address"
            placeholder="Enter Home Address"
            name="homeAddress"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.homeAddress && errors.homeAddress && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.homeAddress}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.merchantLocation}
            label="Merchant Location"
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
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.phoneNumber}
            label="Phone Number"
            placeholder="Enter Phone Number"
            name="phoneNumber"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.phoneNumber && errors.phoneNumber && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.phoneNumber}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.CAC}
            label="CAC Number"
            placeholder="Enter CAC Number"
            name="CAC"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.CAC && errors.CAC && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.CAC}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="phone"
            value={values.businessPhoneNumber}
            label="Business Phone Number"
            placeholder="Enter Business Phone Number"
            name="businessPhoneNumber"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.businessPhoneNumber && errors.businessPhoneNumber && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.businessPhoneNumber}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.TIN}
            label="Tax Identification Number (TIN)"
            placeholder="Enter Tax Identification Number"
            name="TIN"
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
    </div>
  );
};
