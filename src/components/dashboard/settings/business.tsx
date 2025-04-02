import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { findDifferences } from "@/src/utils/function";
import { hsvaToHex } from "@uiw/color-convert";
import Wheel from "@uiw/react-color-wheel";
import { Field, FieldProps, Form, Formik } from "formik";
import { isEmpty } from "lodash";
import { useState } from "react";
import ImageUploader from "../../imageUpload/imageUpload";
import Spinner from "../../spinner";
import Toggle from "../../toggle/toggle";
import ColorWheelComponent from "../../wheel/colorWheel";
import StaffLoginURL from "./staffLoginUrl";

type Props = {};

export default function Business({}: Props) {
  const { merchantDetails, updateBusinessInfoMutation } = useMerchantProfile();
  const initialValues = {
    name: merchantDetails?.data?.merchant?.name ?? "",
    category: merchantDetails?.data?.merchant?.category ?? "",
    location: merchantDetails?.data?.merchant?.location ?? "",
    address: merchantDetails?.data?.merchant?.address ?? "",
    cac: merchantDetails?.data?.merchant?.cac ?? "",
    tin: merchantDetails?.data?.merchant?.tin ?? "",
    number_of_staff: merchantDetails?.data?.merchant?.number_of_staff ?? "",
    business_phone: merchantDetails?.data?.merchant?.business_phone ?? "",
    phone_number: merchantDetails?.data?.merchant?.phone_number ?? "",
    business_owner_name:
      merchantDetails?.data?.merchant?.business_owner_name ?? "",
    business_email: merchantDetails?.data?.merchant?.business_email ?? "",
    image: merchantDetails?.data?.merchant?.image ?? "",
    primary_color: merchantDetails?.data?.merchant?.primary_color ?? "",
    secondary_color: merchantDetails?.data?.merchant?.secondary_color ?? "",
    website_url: merchantDetails?.data?.merchant?.website_url ?? "",
    facebook_url: merchantDetails?.data?.merchant?.facebook_url ?? "",
    instagram_url: merchantDetails?.data?.merchant?.instagram_url ?? "",
    twitter_url: merchantDetails?.data?.merchant?.twitter_url ?? "",
    tiktok_url: merchantDetails?.data?.merchant?.tiktok_url ?? "",
  };

  const handleSubmit = async (values: any) => {
    const updatePayload = findDifferences(values, initialValues);

    if (!isEmpty(updatePayload)) {
      updateBusinessInfoMutation.mutateAsync(updatePayload);
    }
  };
  // console.log({ merchantDetails });
  const [toggle, setToggle] = useState(false);
  const [toggle2, setToggle2] = useState(false);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [hsva, setHsva] = useState({ h: 214, s: 43, v: 90, a: 1 });
  const [dragValue, setDragValue] = useState(25);
  const [dragValue2, setDragValue2] = useState(75);
  const handleFirstDrag = (value: number) => {
    setDragValue(value);
    setHsva({ ...hsva, h: value });
  };

  const handleSecondDrag = (value: number) => {
    setDragValue2(value);
    setHsva({ ...hsva, s: value });
  };
  return (
    <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
      <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
        Business Information
      </p>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ resetForm, values, setFieldValue }) => {
          return (
            <Form>
              <div className="my-4 w-full flex items-center justify-start gap-4 ">
                <div className="relative w-fit">
                  {base64Image || merchantDetails?.data?.merchant?.image ? (
                    <ImageUploader
                      className="w-[141px] rounded-full h-[141px]"
                      apiImage=""
                      defaultIcon={
                        merchantDetails?.data?.merchant?.image ??
                        "https://placehold.co/200/png"
                      }
                      onBase64Change={(base64String: string) => {
                        console.log("Business String", base64String);
                        setBase64Image(base64String);
                        setFieldValue("image", base64String);
                      }}
                      isDisabled={false}
                    />
                  ) : (
                    <div className="w-[141px] h-[141px] rounded-full bg-[#008B4D] flex items-center justify-center text-white text-[40px] font-bold">
                      {merchantDetails?.data?.merchant?.name
                        ?.split(" ")
                        .map((word: string) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                </div>

                <div>
                  <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
                    {merchantDetails?.data?.merchant?.name}
                  </p>
                </div>

                {/* <StaffLoginURL /> */}
              </div>
              <div className=" space-y-4">
                <div className="flex flex-col mt-[20px] items-start justify-start gap-3">
                  <p className="text-[#333333] font-[500] whitespace-nowrap text-[16px] leading-[24px]">
                    Change Brand Color(Main/Primary Color)
                  </p>

                  <Toggle
                    onChange={() => setToggle(!toggle)}
                    label=""
                    checked={toggle}
                  />
                  {toggle && (
                    // <div>
                    //   <Wheel
                    //     color={hsva}
                    //     onChange={(color) =>
                    //       setHsva({ ...hsva, ...color.hsva })
                    //     }
                    //   />
                    //   <input
                    //     type="range"
                    //     min="0"
                    //     max="100"
                    //     value={dragValue}
                    //     onChange={(e: any) => handleFirstDrag(e.target.value)}
                    //     style={{
                    //       background: hsvaToHex({ ...hsva, h: dragValue }),
                    //     }}
                    //     className="mt-4 w-full"
                    //   />
                    //   <input
                    //     type="range"
                    //     min="0"
                    //     max="100"
                    //     value={dragValue2}
                    //     onChange={(e: any) => handleSecondDrag(e.target.value)}
                    //     className="mt-4 w-full"
                    //     style={{
                    //       background: hsvaToHex({ ...hsva, s: dragValue2 }),
                    //     }}
                    //   />
                    // </div>
                    <ColorWheelComponent />
                  )}
                </div>
                <div className="flex flex-col mt-[20px] items-start justify-start gap-3">
                  <p className="text-[#333333] font-[500] whitespace-nowrap text-[16px] leading-[24px]">
                    Change Brand Color(Secondary Color)
                  </p>

                  <Toggle
                    onChange={() => setToggle2(!toggle2)}
                    label=""
                    checked={toggle2}
                  />
                  {toggle2 && (
                    <div>
                      <Wheel
                        color={hsva}
                        onChange={(color) =>
                          setHsva({ ...hsva, ...color.hsva })
                        }
                      />

                      <input
                        title="Hue"
                        type="range"
                        min="0"
                        max="100"
                        value={dragValue}
                        onChange={(e: any) => handleFirstDrag(e.target.value)}
                        style={{
                          background: hsvaToHex({ ...hsva, h: dragValue }),
                        }}
                        className="mt-4 w-full"
                      />
                      <input
                        title="Saturation"
                        type="range"
                        min="0"
                        max="100"
                        value={dragValue2}
                        onChange={(e: any) => handleSecondDrag(e.target.value)}
                        className="mt-4 w-full"
                        style={{
                          background: hsvaToHex({ ...hsva, s: dragValue2 }),
                        }}
                      />
                    </div>
                  )}
                </div>
                <Field name="address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
                      placeholder="123 Street USA, Lion Building Enugu State."
                      type="text"
                      label="Business Physical Address"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>

                <Field name="business_email">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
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
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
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
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        placeholder="Your Facebook Url"
                        type="text"
                        label="Facebook Url"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="instagram_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        placeholder="Your Instagram Url"
                        type="text"
                        label="Instagram Url"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="twitter_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        placeholder="Your Twitter Url"
                        type="text"
                        label="Twitter Url"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="tiktok_url">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        placeholder="Your Tiktok Url"
                        type="text"
                        label="Tiktok Url"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="number_of_staff">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        type="text"
                        label="Number of Staff"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="business_phone">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        type="text"
                        label="Business Phone"
                        labelVariant="coloured"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div>
              </div>

              <div className="flex gap-2 items-end my-12 justify-center  md:justify-end w-full">
                <div className="flex gap-3 md:flex-row flex-col  items-center md:items-end w-fit h-auto">
                  <button
                    onClick={() => resetForm()}
                    className="underline whitespace-nowrap pt-[20px] pb-[20px]"
                  >
                    Discard Changes
                  </button>

                  <PrimaryButton
                    type="submit"
                    disabled={updateBusinessInfoMutation?.isPending}
                    width=""
                    className="pt-[20px] pb-[20px] pr-[50px] pl-[50px]"
                  >
                    {updateBusinessInfoMutation?.isPending ? (
                      <Spinner />
                    ) : (
                      "Save Changes"
                    )}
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
