import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import { OnboardingFormData } from "@/src/utils/formData";
import { useFormikContext } from "formik";

type Props = { merchantCategoryOptions: { label: string; value: string }[] };

export const OnBoardingForm1 = ({ merchantCategoryOptions }: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();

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
            value={values.name}
            label="Name Of Business"
            placeholder="Enter Business Name"
            name="name"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.name && errors.name && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.name}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            value={values.business_owners_name}
            variant="coloured"
            label="Business Owners Name"
            placeholder="Enter Business Owners Name"
            name="business_owners_name"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.business_owners_name && errors.business_owners_name && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.business_owners_name}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue("category", option.value);
            }}
            variant="coloured"
            value={values?.category}
            label="Merchant Category"
            placeholder="Select Merchant category"
            options={merchantCategoryOptions || []}
            name="category"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.category && errors.category && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.category}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.home_address}
            label="Home Address"
            placeholder="Enter Home Address"
            name="home_address"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.home_address && errors.home_address && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.home_address}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.location}
            label="Merchant Location"
            placeholder="Enter Merchant Location"
            name="location"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.location && errors.location && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.location}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.phone_number}
            label="Phone Number"
            placeholder="Enter Phone Number"
            name="phone_number"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.phone_number && errors.phone_number && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.phone_number}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
            value={values.cac}
            label="CAC Number"
            placeholder="Enter CAC Number"
            name="cac"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.cac && errors.cac && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.cac}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="phone"
            value={values.business_phone}
            label="Business Phone Number"
            placeholder="Enter Business Phone Number"
            name="business_phone"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.business_phone && errors.business_phone && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.business_phone}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.tin}
            label="Tax Identification Number (TIN)"
            placeholder="Enter Tax Identification Number"
            name="tin"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.tin && errors.tin && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.tin}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
