// @ts-nocheck
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import useAuthQueries from "@/src/hooks/auth/useAuthQueries";
import { OnboardingFormData } from "@/src/utils/formData";
import { useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { FaInfoCircle } from "react-icons/fa";

type Props = { merchantCategoryOptions: { label: string; value: string }[] };

const InfoTooltip = ({
  message,
  children = (
    <FaInfoCircle className="text-gray-500 hover:text-gray-700 cursor-pointer" />
  ),
}: {
  message: string;
  children: React.ReactNode;
}) => (
  <div className="group relative inline-block">
    {children}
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

  const nameOfBusiness = (
    <div className="w-full h-full flex-col flex">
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
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.name}
        </div>
      )}
    </div>
  );

  const businessCategory = (
    <div className="w-full h-full flex-col flex">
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
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.category}
        </div>
      )}
    </div>
  );

  const cac = (
    <div className="w-full h-full flex-col flex">
      <PrimaryInput
        size="lg"
        type="text"
        value={values.cac}
        label={
          <InfoTooltip message="Business registration number from CAC. Required but can be provided later if unavailable.">
            <div className="flex items-center gap-1">
              CAC Number
              <FaInfoCircle className="text-gray-500 hover:text-gray-700 cursor-pointer" />
            </div>
          </InfoTooltip>
        }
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
  );

  const tin = (
    <div className="w-full h-full flex-col flex">
      <PrimaryInput
        size="lg"
        type="text/number"
        value={values.tin}
        label={
          <InfoTooltip message="Tax Identification Number - required for tax compliance. Can be provided later if unavailable.">
            <div className="flex items-center gap-1">
              Tax Identification Number (TIN)
              <FaInfoCircle className="text-gray-500 hover:text-gray-700 cursor-pointer" />
            </div>
          </InfoTooltip>
        }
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
  );

  const esbn = (
    <div className="w-full h-full flex-col flex">
      <PrimaryInput
        size="lg"
        type="text"
        value={values.esbn}
        label={
          <InfoTooltip message="Electronic Serial Batch Number - optional identifier for batch tracking.">
            <div className="flex items-center gap-1">
              ESBN
              <FaInfoCircle className="text-gray-500 hover:text-gray-700 cursor-pointer" />
            </div>
          </InfoTooltip>
        }
        placeholder="Enter ESBN (Optional)"
        name="esbn"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.esbn && errors.esbn && (
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.esbn}
        </div>
      )}
    </div>
  );

  const businessOwnerName = (
    <div className="w-full flex-col flex">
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
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.business_owner_name}
        </div>
      )}
    </div>
  );

  const businessLocation = (
    <div className="w-full h-full flex-col flex">
      <PrimaryInput
        size="lg"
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
  );

  const phoneNumber = (
    <div className="w-full flex-col flex">
      <PrimaryInput
        size="lg"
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
  );

  const businessEmail = (
    <div className="w-full flex-col flex">
      <PrimaryInput
        size="lg"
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
  );

  const businessPhoneNumber = (
    <div className="w-full flex-col flex">
      <PrimaryInput
        size="lg"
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
  );

  const tinCategory = (
    <div className="w-full h-full flex-col flex">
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
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.tin_category}
        </div>
      )}
    </div>
  );

  const lga = (
    <div className="w-full h-full flex-col flex">
      <Select
        onSelect={(option: { label: string; value: string }) => {
          setFieldValue("lga", option.value);
        }}
        value={values?.lga}
        label="Select LGA of Business Operations"
        placeholder="Select LGA"
        options={[
          { label: "Aninri", value: "Aninri" },
          { label: "Awgu", value: "Awgu" },
          { label: "Enugu East", value: "Enugu East" },
          { label: "Enugu North", value: "Enugu North" },
          { label: "Enugu South", value: "Enugu South" },
          { label: "Ezeagu", value: "Ezeagu" },
          { label: "Igbo Etiti", value: "Igbo Etiti" },
          { label: "Igbo Eze North", value: "Igbo Eze North" },
          { label: "Igbo Eze South", value: "Igbo Eze South" },
          { label: "Isi Uzo", value: "Isi Uzo" },
          { label: "Nkanu East", value: "Nkanu East" },
          { label: "Nkanu West", value: "Nkanu West" },
          { label: "Nsukka", value: "Nsukka" },
          { label: "Oji River", value: "Oji River" },
          { label: "Udenu", value: "Udenu" },
          { label: "Udi", value: "Udi" },
          { label: "Uzo-Uwani", value: "Uzo-Uwani" },
        ]}
        name="lga"
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.lga && errors.lga && (
        <div className="text-[#D0342C] font-[400] text-[14px]">
          {errors.lga}
        </div>
      )}
    </div>
  );

  return (
    <div className="my-8">
      <p className="text-center mb-10 text-[12px] lg:text-[20px] leading-[16px] lg:leading-[27px] font-medium max-w-3xl mx-auto">
        To ensure a smooth onboarding experience, please complete the entire
        onboarding process once you start.
      </p>
      <div className="grid lg:grid-cols-2 gap-4">
        {nameOfBusiness}
        {businessCategory}

        {cac}
        {tin}

        {businessEmail}
        {businessPhoneNumber}

        {businessLocation}
        {lga}

        {esbn}
        {tinCategory}

        {businessOwnerName}
        {phoneNumber}
      </div>
    </div>
  );
};
