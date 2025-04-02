import editIcon from "@/src/assets/dashboardIcons/editIcon.svg";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import useUserProfile from "@/src/hooks/dashboardQueries/useSettings";
import { findDifferences } from "@/src/utils/function";
import { Field, FieldProps, Form, Formik } from "formik";
import { isEmpty } from "lodash";
import Image from "next/image";
import { useState } from "react";
import ImageUploader from "../../imageUpload/imageUpload";
import Spinner from "../../spinner";
import Avatar from "@/src/assets/dashboardIcons/user.svg";

type Props = {};

function Profile({}: Props) {
  const { user, updateProfileMutation } = useUserProfile();
  const initialValues = {
    name: user?.data?.name ?? "",
    email: user?.data?.email ?? "",
    address: user?.data?.address ?? "",
    password: user?.data?.password ?? "",
    image: user?.data?.image ?? "",
  };
  const handleSubmit = async (values: any) => {
    const updatePayload = findDifferences(values, initialValues);
    console.log(updatePayload);
    if (!isEmpty(updatePayload)) {
      updateProfileMutation.mutateAsync(updatePayload);
    }
  };
  // console.log(user.data);
  const [base64Image, setBase64Image] = useState<string | null>(null);

  return (
    <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
      <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
        Personal Information
      </p>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ resetForm, setFieldValue }) => {
          return (
            <Form>
              <div className="my-4 w-full flex items-center justify-start gap-4 ">
                <div className="relative w-fit">
                  <Image
                    src={editIcon}
                    alt="profile icon"
                    className="absolute bottom-[25px] z-30 right-[4px]"
                  />
                  {base64Image || user?.data?.image ? (
                    <ImageUploader
                      className="w-[100px] rounded-full h-[100px] overflow-hidden"
                      apiImage={user?.data?.image || ""}
                      defaultIcon={Avatar}
                      onBase64Change={(base64String: string) => {
                        setBase64Image(base64String);
                        setFieldValue("image", base64String);
                      }}
                    />
                  ) : (
                    <div className="w-[100px] h-[100px] rounded-full bg-[#008B4D] flex items-center justify-center text-white text-[32px] font-bold overflow-hidden">
                      {user?.data?.name
                        ?.split(" ")
                        .map((word: string) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                </div>

                <div>
                  <p className=" text-[18px] md:text-[15px] lg:text-[20px] leading-[30.6px] text-[#333333] ">
                    {user?.data?.name ?? "John Doe"}
                  </p>
                  <p className="font-[300] text-sm leading-[20.6px] text-[#333333] ">
                    {user?.data?.type ?? "manager"}
                  </p>
                </div>
              </div>
              <div className=" space-y-4 w-full">
                <Field name="name">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray text-sm "
                      placeholder="John Doe"
                      type="text"
                      label="Full Name"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name="email">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray text-sm  "
                      placeholder="JohnDoe@johnDoe.doe"
                      type="email"
                      label="Email"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <Field name="address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray text-sm "
                      placeholder="123 Street USA, Chicago"
                      type="text"
                      label="Address"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <Field name="password">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        labelVariant="coloured"
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
                        type="password"
                        label="New Password"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>

                  <Field name="confirm_password">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        labelVariant="coloured"
                        bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray text-sm "
                        type="password"
                        label="Confirm Password"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div>
              </div>
              <div className="flex gap-4 items-center my-12 justify-center md:justify-end w-full">
                <div className="flex gap-4 md:flex-row flex-col items-center w-fit h-auto">
                  <button
                    type="button"
                    onClick={() => resetForm()}
                    className="underline whitespace-nowrap hover:no-underline underline-offset-2"
                  >
                    Discard Changes
                  </button>

                  <PrimaryButton
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    width="fit lg:h-[2.5rem] h-[2rem] "
                    className="pt-[20px] pb-[20px] pr-[50px] pl-[50px]"
                  >
                    {updateProfileMutation.isPending ? (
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

export default Profile;
