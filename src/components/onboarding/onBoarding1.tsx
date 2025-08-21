// @ts-nocheck
import { PrimaryInput } from "@/components/inputs/input";
import Select from "@/components/select/select";
import useAuthQueries from "@/hooks/auth/useAuthQueries";
import { useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { FaInfoCircle } from "react-icons/fa";
import statesAndLgas from "../../../public/data/area.json";
import PhoneNumberInput from "../inputs/PhoneNumberInput";
import { NewMerchant } from "@/schemas/merchant.schema";

type Props = { merchantCategoryOptions: { label: string; value: string }[] };

const InfoTooltip = ({
  message,
  children = (
    <FaInfoCircle className="cursor-pointer text-gray-500 hover:text-gray-700" />
  ),
}: {
  message: string;
  children: React.ReactNode;
}) => (
  <div className="group relative inline-block">
    {children}
    <div className="invisible absolute bottom-full z-10 mb-1 w-64 rounded bg-gray-800 p-2 text-sm text-white group-hover:visible">
      {message}
    </div>
  </div>
);

export const OnBoardingForm1 = ({ merchantCategoryOptions }: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<NewMerchant>();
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

  const nameOfBusiness = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        type="text"
        value={values.name}
        label="Name Of Business"
        placeholder="Enter business name"
        name="name"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.name && errors.name && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.name}
        </div>
      )}
    </div>
  );

  const businessCategory = (
    <div className="flex h-full w-full flex-col">
      <Select
        onSelect={(option: { label: string; value: string }) => {
          setFieldValue("category", option.value);
        }}
        value={values?.category}
        label="Business Category"
        placeholder="Select Business category"
        options={merchantCategoryOptions || []}
        name="category"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.category && errors.category && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.category}
        </div>
      )}
    </div>
  );

  const cac = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        type="text"
        value={values.cac}
        label={
          <InfoTooltip message="Business registration number from CAC. Required but can be provided later if unavailable.">
            <div className="flex items-center gap-1">
              CAC Number
              <FaInfoCircle className="cursor-pointer text-gray-500 hover:text-gray-700" />
            </div>
          </InfoTooltip>
        }
        placeholder="Enter CAC Number"
        name="cac"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.cac && errors.cac && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.cac}
        </div>
      )}
    </div>
  );

  const tin = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        type="text/number"
        value={values.tin}
        label={
          <InfoTooltip message="Tax Identification Number - required for tax compliance. Can be provided later if unavailable.">
            <div className="flex items-center gap-1">
              Tax Identification Number (TIN)
              <FaInfoCircle className="cursor-pointer text-gray-500 hover:text-gray-700" />
            </div>
          </InfoTooltip>
        }
        placeholder="Enter Tax Identification Number"
        name="tin"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.tin && errors.tin && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.tin}
        </div>
      )}
    </div>
  );

  const esbn = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        type="text"
        value={values.esbn}
        label={
          <InfoTooltip message="Electronic Serial Batch Number - optional identifier for batch tracking.">
            <div className="flex items-center gap-1">
              ESBN
              <FaInfoCircle className="cursor-pointer text-gray-500 hover:text-gray-700" />
            </div>
          </InfoTooltip>
        }
        placeholder="Enter ESBN (Optional)"
        name="esbn"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.esbn && errors.esbn && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.esbn}
        </div>
      )}
    </div>
  );

  const businessOwnerName = (
    <div className="flex w-full flex-col">
      <PrimaryInput
        size="lg"
        value={values.business_owner_name}
        label="Business Owners Name"
        placeholder="Enter business owner's name"
        name="business_owner_name"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.business_owner_name && errors.business_owner_name && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.business_owner_name}
        </div>
      )}
    </div>
  );

  const businessLocation = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        type="text/number"
        value={values.location}
        label="Business State Location"
        placeholder="Enter Merchant State"
        name="location"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.location && errors.location && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.location}
        </div>
      )}
    </div>
  );

  const phoneNumber = (
    <div className="flex w-full flex-col">
      <PhoneNumberInput
        label="Personal Phone Number"
        placeholder="Enter Phone Number"
        name="phone_number"
        onChange={(value) => setFieldValue("phone_number", value)}
        onBlur={handleBlur}
        error={errors.phone_number}
      />
    </div>
  );

  const businessEmail = (
    <div className="flex w-full flex-col">
      <PrimaryInput
        size="lg"
        value={values.business_email}
        label="Business Email Address"
        placeholder="Enter Business Email Address"
        name="business_email"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.business_email && errors.business_email && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.business_email}
        </div>
      )}
    </div>
  );

  const businessPhoneNumber = (
    <div className="flex w-full flex-col">
      <PhoneNumberInput
        label="Business Phone Number"
        placeholder="Enter Business Phone Number"
        name="business_phone"
        onChange={(value) => setFieldValue("business_phone", value)}
        onBlur={handleBlur}
        error={errors.business_phone}
      />
    </div>
  );

  const tinCategory = (
    <div className="flex h-full w-full flex-col">
      <Select
        onSelect={(option: { label: string; value: string }) => {
          setFieldValue("tin_category", option.value);
        }}
        value={values?.tin_category}
        label="Category of Tax Identification Number (TIN)"
        placeholder="Select Category of Tax Identification Number (TIN)"
        options={[
          { label: "Individual TIN", value: "Individual TIN" },
          { label: "Corporate TIN", value: "Corporate TIN" },
        ]}
        name="tin_category"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.tin_category && errors.tin_category && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.tin_category}
        </div>
      )}
    </div>
  );

  const address = (
    <div className="flex h-full w-full flex-col">
      <PrimaryInput
        size="lg"
        value={values.address}
        label="Business Address"
        placeholder="Enter Business Address"
        name="address"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.address && errors.address && (
        <div className="text-[14px] font-normal text-[#D0342C]">
          {errors.address}
        </div>
      )}
    </div>
  );

  return (
    <div className="my-8">
      <p className="mx-auto mb-10 max-w-3xl text-center text-[12px] leading-[16px] font-medium lg:text-[20px] lg:leading-[27px]">
        To ensure a smooth onboarding experience, please complete the entire
        onboarding process once you start.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        {nameOfBusiness}
        {businessCategory}

        {cac}
        {tin}

        {businessEmail}
        {businessPhoneNumber}

        {businessLocation}
        {address}

        {esbn}
        {tinCategory}

        {businessOwnerName}
        {phoneNumber}
      </div>
    </div>
  );
};
