import { FaPen } from "react-icons/fa";
import {
  AddButton,
  OperatorButton,
  PrimaryButton,
} from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { findDifferences } from "@/src/utils/function";
import { Field, FieldArray, FieldProps, Form, Formik } from "formik";
import { isEmpty } from "lodash";
import { useState } from "react";
import ImageUploader from "../../imageUpload/imageUpload";
import Spinner from "../../spinner";
import Toggle from "../../toggle/toggle";
import { DEFAULT_THEME_HUE, setThemeHue } from "@/src/utils/theme.utils";
import Select from "../../select/select";

import { useStatesAndLgas } from "@/src/hooks/dashboardQueries/useMerchant";

import { Merchant, merchantSchema } from "@/src/schemas/merchant.schema";
import { withZodSchema } from "@/src/utils/zod";
import { BsTrash, BsTrash2 } from "react-icons/bs";
import { BiPlus } from "react-icons/bi";

export default function Business() {
  const { merchantDetails, updateBusinessInfoMutation } = useMerchantProfile();
  const states = useStatesAndLgas();

  const merchantData = merchantDetails?.data?.merchant;
  const initialValues: Merchant = {
    name: merchantData?.name ?? "",
    category: merchantData?.category ?? "",
    store_locations: merchantData?.store_locations ?? [],
    location: merchantData?.location ?? "",
    address: merchantData?.address ?? "",
    cac: merchantData?.cac ?? "",
    esbn: merchantData?.esbn ?? "",
    tin: merchantData?.tin ?? "",
    tin_category: merchantData?.tin_category ?? "",
    number_of_staff: merchantData?.number_of_staff ?? "",
    business_phone: merchantData?.business_phone ?? "",
    phone_number: merchantData?.phone_number ?? "",
    business_owner_name: merchantData?.business_owner_name ?? "",
    business_email: merchantData?.business_email ?? "",
    image: merchantData?.image ?? "",
    primary_color: merchantData?.primary_color ?? "",
    secondary_color: merchantData?.secondary_color ?? "",
    website_url: merchantData?.website_url ?? "",
    facebook_url: merchantData?.facebook_url ?? "",
    instagram_url: merchantData?.instagram_url ?? "",
    twitter_url: merchantData?.twitter_url ?? "",
    tiktok_url: merchantData?.tiktok_url ?? "",
    account_details: merchantData?.account_details ?? [],
    work_period: merchantData?.work_period ?? {},
    takeout_fee: merchantData?.takeout_fee ?? "",
  };

  const handleSubmit = async (values: any) => {
    const parsedValue = merchantSchema.parse(values);
    const updatePayload = findDifferences(parsedValue, initialValues);

    if (!isEmpty(updatePayload)) {
      await updateBusinessInfoMutation.mutateAsync(updatePayload);
    }
  };
  const [toggle, setToggle] = useState(
    merchantData?.primary_color ? true : false
  );
  const [base64Image, setBase64Image] = useState<string | null>(null);

  return (
    <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-primary/[4%] font-manrope border-primary/[40%] items-start">
      <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
        Business Information
      </p>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        enableReinitialize={true}
        validate={withZodSchema(merchantSchema)}
      >
        {({
          resetForm,
          values,
          setFieldValue,
          initialValues,
          isSubmitting,
          errors,
        }) => {
          return (
            <Form>
              <div className="my-4 w-full flex items-center justify-start gap-4 mb-8">
                <label
                  htmlFor="business-image-upload"
                  className="relative w-fit cursor-pointer block group"
                >
                  <div className="absolute right-0 bottom-0 z-30 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center pointer-events-none">
                    <FaPen className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <ImageUploader
                    id="business-image-upload"
                    className="w-[200px] h-[200px] rounded-full object-cover group-hover:opacity-90 transition-opacity bg-primary/10"
                    apiImage={merchantData?.image || ""}
                    defaultIcon="/default-business-image.jpg"
                    onBase64Change={(base64String: string) => {
                      setBase64Image(base64String);
                      setFieldValue("image", base64String);
                    }}
                    width={200}
                    height={200}
                  />
                </label>

                <div>
                  <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
                    {merchantData?.name}
                  </p>
                </div>
              </div>

              <div className=" space-y-4">
                <div className="flex flex-col mt-[20px] items-start justify-start gap-3">
                  <p className="text-[#333333] font-[500] whitespace-nowrap text-[16px] leading-[24px]">
                    Change Brand Color
                  </p>

                  <div className="flex items-center gap-6 mb-4">
                    <Toggle
                      onChange={() => setToggle(!toggle)}
                      label=""
                      checked={toggle}
                    />
                    {toggle && (
                      <pre className="bg-primary/10 px-2 py-1 rounded-md">
                        {merchantData?.primary_color}
                      </pre>
                    )}
                  </div>

                  {toggle && (
                    <>
                      <Field name="primary_color">
                        {({
                          field: { onChange, ...field },
                          meta,
                        }: FieldProps) => (
                          <div
                            className="relative size-40 overflow-hidden rounded-full border ring"
                            style={{
                              background:
                                field.value ??
                                `repeating-linear-gradient(#fff 0 10px, #eee8 10px 20px), 
                              repeating-linear-gradient(90deg, #fff 0 10px, #eee8 10px 20px)`,
                            }}
                          >
                            <input
                              type="color"
                              className="absolute inset-0 size-full opacity-0"
                              onChange={(e) => {
                                setThemeHue(e.target.value);
                                onChange(e);
                              }}
                              {...field}
                            />
                          </div>
                        )}
                      </Field>
                      <div className="text-sm text-amber-600">
                        *In order to preserve readable content, we only process
                        the HUE value of the color picked
                      </div>
                    </>
                  )}
                </div>

                <Field name="location">
                  {({ field, meta }: FieldProps) => (
                    <div className="w-full h-full flex-col flex">
                      <Select
                        onSelect={(option) => {
                          setFieldValue("location", option.value);
                        }}
                        value={field.value}
                        label="Business State Location"
                        placeholder="Select State Location"
                        options={[{ label: "Enugu", value: "enugu" }]}
                        name="location"
                      />
                      {meta.touched && meta.error && (
                        <div className="text-[#D0342C] font-[400] text-[14px]">
                          {meta.error}
                        </div>
                      )}
                    </div>
                  )}
                </Field>

                <Field name="address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Your Business Address"
                      label="Business Address"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>

                <Field name="business_email">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Your Business Email Address"
                      label="Business Email Address"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>

                <Field name="website_url">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      placeholder="Your Business Website Url"
                      type="text"
                      label="Business Website Url"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field name="facebook_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="Your Facebook Url"
                        type="text"
                        label="Facebook Url"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="instagram_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="Your Instagram Url"
                        type="text"
                        label="Instagram Url"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="twitter_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="Your Twitter Url"
                        type="text"
                        label="Twitter Url"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="tiktok_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        placeholder="Your Tiktok Url"
                        type="text"
                        label="Tiktok Url"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="number_of_staff">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        type="text"
                        label="Number of Staff"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="business_phone">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        type="text"
                        label="Business Phone"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div>

                <Field name="takeout_fee">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      type="text"
                      label="Takeout Fee"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>

                <FieldArray name="store_locations">
                  {({ push, remove }) => (
                    <fieldset className="space-y-4 border rounded-lg p-4">
                      <legend>Store Locations</legend>
                      {values.store_locations.map((location, index) => {
                        return (
                          <div
                            key={index}
                            className="grid grid-cols-2 gap-2 border-black [&:not(:last-of-type)]:border-b"
                          >
                            <Field name={`store_locations.${index}.name`}>
                              {({ field, meta }: FieldProps) => (
                                <PrimaryInput
                                  placeholder="Store Location Name"
                                  type="text"
                                  label="Name of Location"
                                  {...field}
                                  error={
                                    meta.touched && meta.error ? meta.error : ""
                                  }
                                />
                              )}
                            </Field>
                            <Field name={`store_locations.${index}.state`}>
                              {({ field, meta }: FieldProps) => (
                                <Select
                                  placeholder="Store Location State"
                                  label="State"
                                  isLoading={states.isPending}
                                  searchable
                                  {...field}
                                  options={Object.keys(states?.data ?? []).map(
                                    (state) => ({ label: state, value: state })
                                  )}
                                  onSelect={(option) => {
                                    setFieldValue(
                                      `store_locations.${index}.state`,
                                      option.value
                                    );
                                    setFieldValue(
                                      `store_locations.${index}.lga`,
                                      ""
                                    );
                                  }}
                                  error={
                                    meta.touched && meta.error ? meta.error : ""
                                  }
                                />
                              )}
                            </Field>
                            <Field name={`store_locations.${index}.lga`}>
                              {({ field, meta }: FieldProps) => (
                                <Select
                                  placeholder="Store Location LGA"
                                  label="LGA"
                                  isLoading={states.isPending}
                                  disabled={!location.state}
                                  searchable
                                  {...field}
                                  options={
                                    states.data?.[location.state]?.map(
                                      (lga) => ({ label: lga, value: lga })
                                    ) ?? []
                                  }
                                  onSelect={(option) => {
                                    setFieldValue(
                                      `store_locations.${index}.lga`,
                                      option.value
                                    );
                                  }}
                                  error={
                                    meta.touched && meta.error ? meta.error : ""
                                  }
                                />
                              )}
                            </Field>
                            <Field name={`store_locations.${index}.address`}>
                              {({ field, meta }: FieldProps) => (
                                <PrimaryInput
                                  type="text"
                                  label="Address"
                                  {...field}
                                  error={
                                    meta.touched && meta.error ? meta.error : ""
                                  }
                                />
                              )}
                            </Field>

                            <AddButton
                              className="w-fit text-red-500 border-red-500 hover:bg-red-100"
                              variant="red"
                              onClick={() => remove(index)}
                            >
                              <BsTrash />
                            </AddButton>
                          </div>
                        );
                      })}

                      <PrimaryButton
                        variant="transparent"
                        onClick={() =>
                          push({ name: "", address: "", state: "", lga: "" })
                        }
                      >
                        <BiPlus />
                        Add Store Location
                      </PrimaryButton>
                    </fieldset>
                  )}
                </FieldArray>
              </div>

              <div className="flex flex-col gap-2 items-end my-12 justify-center  md:justify-end w-full">
                {Object.keys(errors).length > 0 && (
                  <p className="text-red-500">
                    Some fields are invalid &mdash;{" "}
                    {Object.keys(errors).join(", ")}
                  </p>
                )}
                <div className="flex gap-3 md:flex-row flex-col  items-center md:items-end w-fit h-auto">
                  <PrimaryButton
                    variant="transparent"
                    onClick={() => {
                      resetForm();
                      setThemeHue(
                        initialValues.primary_color || String(DEFAULT_THEME_HUE)
                      );
                    }}
                  >
                    Discard Changes
                  </PrimaryButton>

                  <PrimaryButton type="submit" disabled={isSubmitting}>
                    {isSubmitting ? <Spinner /> : "Save Changes"}
                  </PrimaryButton>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}
