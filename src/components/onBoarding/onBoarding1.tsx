// @ts-nocheck
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import useAuthQueries from "@/src/hooks/auth/useAuthQueries";
import { OnboardingFormData } from "@/src/utils/formData";
import { useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { FaInfoCircle } from "react-icons/fa";

type Props = { merchantCategoryOptions: { label: string; value: string }[] };

const InfoTooltip = ({ message }: { message: string }) => (
  <div className="group relative inline-block ml-2">
    <FaInfoCircle className="text-gray-500 hover:text-gray-700 cursor-pointer" />
    <div className="absolute z-10 invisible group-hover:visible bg-gray-800 text-white text-sm rounded p-2 bottom-full mb-1 w-64">
      {message}
    </div>
  </div>
);

export const OnBoardingForm1 = ({ merchantCategoryOptions }: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();
  const { getCac, getTin } = useAuthQueries();
  const [isPopulated, setIsPopulated] = useState(false);
  const resetFormFields = () => {
    const fields = [
      "business_owner_name",
      "name",
      "location",
      "phone_number",
      "tin",
      "tin_category",
      "business_phone",
      "business_email",
      "esbn",
    ];
    fields.forEach((field) => setFieldValue(field, ""));
    setIsPopulated(false);
  };

  // useEffect(() => {
  // CAC auto-population functionality has been temporarily disabled due to reliability issues
  // The code below was attempting to fetch business details using CAC number and pre-populate form fields
  // but has been commented out due to frequent failures causing poor user experience
  /*
    const fetchCacData = async () => {
      if (values.cac && values.cac.length >= 6) {
        try {
          const response = await getCac.mutateAsync(values.cac);
          if (response) {
            setFieldValue("business_owner_name", response.TaxPayerName);
            setFieldValue("name", response.TaxOfficeName);
            setFieldValue("location", response.Address);
            setFieldValue("phone_number", response.Phone);
            setFieldValue("tin", response.TIN);
            setFieldValue("tin_category", response.TaxPayerType);
            setFieldValue("business_phone", response.Phone);
            setFieldValue("business_email", response.Email);
            setIsPopulated(true);
          }
        } catch (error) {
          console.error("Error fetching CAC data:", error);
          if (isPopulated) {
            resetFormFields();
          }
        }
      } else if (isPopulated && !values.cac) {
        resetFormFields();
      }
    };

    fetchCacData();
    */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [values.cac]);

  // useEffect(() => {
  // TIN auto-population functionality has been temporarily disabled due to reliability issues
  // The code below was attempting to fetch business details using TIN and pre-populate form fields
  // but has been commented out due to frequent failures causing poor user experience
  /*
    const fetchTinData = async () => {
      if (!isPopulated && values.tin && values.tin.length >= 7) {
        try {
          const response = await getTin.mutateAsync(values.tin);
          if (response) {
            setFieldValue("business_owner_name", response.TaxPayerName);
            setFieldValue("name", response.TaxOfficeName);
            setFieldValue("location", response.Address);
            setFieldValue("phone_number", response.Phone);
            setFieldValue("cac", response.RCNumber);
            setFieldValue("tin_category", response.TaxPayerType);
            setFieldValue("business_phone", response.Phone);
            setFieldValue("business_email", response.Email);
            setIsPopulated(true);
          }
        } catch (error) {
          console.error("Error fetching TIN data:", error);
          if (isPopulated) {
            resetFormFields();
          }
        }
      } else if (isPopulated && !values.tin) {
        resetFormFields();
      }
    };

    fetchTinData();
    */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [values.tin, isPopulated]);

  return (
    <div className="my-8">
      <p className="text-[#D0342C] text-center mb-10 text-[12px] lg:text-[20px] leading-[16px] lg:leading-[27px] font-bold">
        To ensure a smooth onboarding experience and avoid any penalties, please
        complete the entire onboarding process once you start.
      </p>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="w-full h-full flex-col flex">
          <div className="flex items-center w-full">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text"
              value={values.cac}
              label={
                <div className="flex items-center gap-1">
                  CAC Number
                  <InfoTooltip message="Corporate Affairs Commission registration number assigned to your business. You will need to provide this identification number later if currently unavailable." />
                </div>
              }
              placeholder="Enter CAC Number"
              name="cac"
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.cac && errors.cac && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.cac}
            </div>
          )}
        </div>{" "}
        <div className="w-full h-full flex-col flex">
          <div className="flex items-center">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text/number"
              value={values.tin}
              label={
                <div className="flex items-center gap-1">
                  Tax Identification Number (TIN)
                  <InfoTooltip message="Unique identifier issued by tax authorities for tax compliance purposes. You will need to get a TIN later if currently unavailable." />
                </div>
              }
              placeholder="Enter Tax Identification Number"
              name="tin"
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.tin && errors.tin && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.tin}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <div className="flex items-center">
            <PrimaryInput
              size="lg"
              variant="coloured"
              type="text"
              value={values.esbn}
              label={
                <div className="flex items-center gap-1">
                  Electronic Serial Batch Number (ESBN)
                  <InfoTooltip message="ESBN is an optional identifier used for batch tracking and electronic serialization of products or services." />
                </div>
              }
              placeholder="Enter ESBN (Optional)"
              name="esbn"
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.esbn && errors.esbn && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.esbn}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text"
            value={values.name}
            label="Name Of Business"
            placeholder="Enter business name"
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
            value={values.business_owner_name}
            variant="coloured"
            label="Business Owners Name"
            placeholder="Enter business owner's name"
            name="business_owner_name"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.business_owner_name && errors.business_owner_name && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.business_owner_name}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.location}
            label="Business Location"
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
            label="Personal Phone Number"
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
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.business_email}
            label="Business Email Address"
            placeholder="Enter Business Email Address"
            name="business_email"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.business_email && errors.business_email && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.business_email}
            </div>
          )}
        </div>
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="number"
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
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue("category", option.value);
            }}
            variant="coloured"
            value={values?.category}
            label="Business Category"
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
        <div className="w-full h-full flex-col flex">
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue("tin_category", option.value);
            }}
            variant="coloured"
            value={values?.tin_category}
            label="Category of Tax Identification Number (TIN)"
            placeholder="Select Category of Tax Identification Number (TIN)"
            options={[
              { label: "Individual TIN", value: "Individual TIN" },
              { label: "Co-Operate TIN", value: "Co-Operate TIN" },
            ]}
            name="tin_category"
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {touched.tin_category && errors.tin_category && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.tin_category}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
