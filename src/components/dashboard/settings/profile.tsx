import { FaPen } from "react-icons/fa";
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
    phone_number: user?.data?.phone_number ?? "",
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
    <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-primary/[4%] font-manrope border-primary/[40%] items-start">
      <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-neutral-800 ">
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
              <div className="my-4 w-full flex items-center justify-start gap-4">
                <label
                  htmlFor="profile-image-upload"
                  className="relative w-fit cursor-pointer block group"
                >
                  <div className="absolute right-0 bottom-0 z-30 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center pointer-events-none">
                    <FaPen className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <ImageUploader
                    id="profile-image-upload"
                    className="w-[200px] h-[200px] rounded-full object-cover group-hover:opacity-90 transition-opacity bg-primary/10"
                    apiImage={user?.data?.image || ""}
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
                  <p className=" text-[18px] md:text-[15px] lg:text-[20px] leading-[30.6px] text-neutral-800 ">
                    {user?.data?.name ?? "John Doe"}
                  </p>
                  <p className="font-[300] text-sm leading-[20.6px] text-neutral-800 ">
                    {user?.data?.type ?? "manager"}
                  </p>
                </div>
              </div>
              <div className=" space-y-4 w-full">
                {" "}
                <Field name="name">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-primary/[40%] bg-primary/5 text-sm "
                      placeholder="John Doe"
                      type="text"
                      label="Full Name"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                <div className="space-y-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field name="email">
                      {({ field, meta }: FieldProps) => (
                        <PrimaryInput
                          bg="border-primary/[40%] bg-primary/5 text-sm"
                          placeholder="JohnDoe@johnDoe.doe"
                          type="email"
                          label="Email"
                          labelVariant="plain"
                          {...field}
                          error={meta.touched && meta.error ? meta.error : ""}
                          disabled
                        />
                      )}
                    </Field>
                    <Field name="phone_number">
                      {({ field, meta }: FieldProps) => (
                        <PrimaryInput
                          bg="border-primary/[40%] bg-primary/5 text-sm"
                          placeholder="123-456-7890"
                          type="tel"
                          label="Phone Number"
                          labelVariant="plain"
                          {...field}
                          error={meta.touched && meta.error ? meta.error : ""}
                          disabled
                        />
                      )}
                    </Field>
                  </div>
                  <div className="text-xs text-amber-600 mb-2">
                    Contact details cannot be changed. Please contact support if
                    you need to update these.
                  </div>
                </div>
                <Field name="address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-primary/[40%] bg-primary/5 text-sm "
                      placeholder="123 Street USA, Chicago"
                      type="text"
                      label="Address"
                      labelVariant="plain"
                      {...field}
                      error={meta.touched && meta.error ? meta.error : ""}
                    />
                  )}
                </Field>
                {/* Not fully ready on the backend - no otp or verification of any sort before pw is changed */}
                {/* <div className="grid grid-cols-2 gap-3 text-sm">
                  <Field name="password">
                    {({ field, meta }: FieldProps) => (
                      <PrimaryInput
                        label
                        bg="border-primary/[40%] w-full bg-primary/[4%] text-gray  "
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
                        label
                        bg="border-primary/[40%] w-full bg-primary/[4%] text-gray text-sm "
                        type="password"
                        label="Confirm Password"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div> */}
              </div>
              <div className="flex gap-4 items-center my-12 justify-center md:justify-end w-full">
                <div className="flex gap-4 md:flex-row flex-col items-center w-fit h-auto">
                  <PrimaryButton
                    variant="transparent"
                    onClick={() => resetForm()}
                  >
                    Discard Changes
                  </PrimaryButton>

                  <PrimaryButton
                    type="submit"
                    disabled={updateProfileMutation.isPending}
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
