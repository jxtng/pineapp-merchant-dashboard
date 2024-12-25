import { PrimaryInput } from '@/src/components/inputs/input';
import Select from '@/src/components/select/select';
import useAuthQueries from '@/src/hooks/auth/useAuthQueries';
import { OnboardingFormData } from '@/src/utils/formData';
import { useFormikContext } from 'formik';
import { useEffect, useState } from 'react';

type Props = { merchantCategoryOptions: { label: string; value: string }[] };

export const OnBoardingForm1 = ({ merchantCategoryOptions }: Props) => {
  const { values, handleChange, handleBlur, errors, touched, setFieldValue } =
    useFormikContext<OnboardingFormData>();
  const { getCac, getTin } = useAuthQueries();
  const [isPopulated, setIsPopulated] = useState(false);

  useEffect(() => {
    const fetchCacData = async () => {
      if (values.cac && values.cac.length >= 6) {
        try {
          const response = await getCac.mutateAsync(values.cac);
          console.log(response);
          if (response) {
            setFieldValue('business_owner_name', response.TaxPayerName);
            setFieldValue('name', response.TaxOfficeName);
            setFieldValue('location', response.Address);
            setFieldValue('phone_number', response.Phone);
            setFieldValue('tin', response.TIN);
            setFieldValue('tin_category', response.TaxPayerType);
            setFieldValue('business_phone', response.Phone);
            setFieldValue('business_email', response.Email);

            setIsPopulated(true);
          }
        } catch (error) {
          console.error('Error fetching CAC data:', error);
        }
      }
    };

    fetchCacData();
  }, [values.cac]);

  useEffect(() => {
    const fetchTinData = async () => {
      if (!isPopulated && values.tin && values.tin.length >= 7) {
        try {
          const response = await getTin.mutateAsync(values.tin);
          if (response) {
            setFieldValue('business_owner_name', response.TaxPayerName);
            setFieldValue('name', response.TaxOfficeName);
            setFieldValue('location', response.Address);
            setFieldValue('phone_number', response.Phone);
            setFieldValue('cac', response.RCNumber);
            setFieldValue('tin_category', response.TaxPayerType);
            setFieldValue('business_phone', response.Phone);
            setFieldValue('business_email', response.Email);
            setIsPopulated(true);
          }
        } catch (error) {
          console.error('Error fetching TIN data:', error);
        }
      }
    };

    fetchTinData();
  }, [values.tin, isPopulated]);

  return (
    <div className=" my-8">
      <p className="text-[#D0342C] text-center my-2 lg:my-4 text-[12px] lg:text-[20px] leading-[16px] lg:leading-[27px] font-bold">
        To ensure a smooth onboarding experience and avoid any penalties, please
        complete the entire onboarding process once you start. If needed, you
        can save your progress and resume the process later when you have
        additional details available.
      </p>
      <div className="grid lg:grid-cols-2 gap-3">
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text"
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
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text"
            // disabled={true}
            value={values.name}
            label="Name Of Business"
            placeholder="Filled automatically from your CAC"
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
            // disabled={true}
            label="Business Owners Name"
            placeholder="Filled automatically from your CAC"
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
          <Select
            onSelect={(option: { label: string; value: string }) => {
              setFieldValue('category', option.value);
            }}
            variant="coloured"
            value={values?.category}
            disabled={!values.cac}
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
        <div className="w-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.address}
            disabled={!values.cac}
            label="Home Address"
            placeholder="Enter Home Address"
            name="address"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.address && errors.address && (
            <div className="text-[#D0342C] font-[400] text-[14px]">
              {errors.address}
            </div>
          )}
        </div>
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.location}
            disabled={!values.cac}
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
            disabled={!values.cac}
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
            disabled={!values.cac}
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
            disabled={!values.cac}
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
              setFieldValue('tin_category', option.value);
            }}
            variant="coloured"
            value={values?.tin_category}
            label="Select Category of Tax Identification Number (TIN)"
            placeholder="Select Category of Tax Identification Number (TIN)"
            options={[
              { label: 'Individual TIN', value: 'Individual TIN' },
              { label: 'Co-Operate TIN', value: 'Co-Operate TIN' },
            ]}
            disabled={!values.cac}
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
        <div className="w-full h-full flex-col flex">
          <PrimaryInput
            size="lg"
            variant="coloured"
            type="text/number"
            value={values.tin}
            disabled={!values.cac}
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
