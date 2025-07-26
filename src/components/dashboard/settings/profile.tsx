import { FaPen } from "react-icons/fa";
import { PrimaryButton } from "@/components/button/button";
import { PrimaryInput } from "@/components/inputs/input";
import useUserProfile from "@/hooks/dashboardQueries/useSettings";
import { findDifferences } from "@/lib/utils";
import { Field, FieldProps, Form, Formik } from "formik";
import { isEmpty } from "lodash";
import Image from "next/image";
import { useState } from "react";
import ImageUploader from "../../imageUpload/imageUpload";
import LegacySpinner from "../../spinner";
import Avatar from "@/assets/dashboardIcons/user.svg";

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
    <div className="w-full items-start rounded-[10px] border border-primary/40 bg-primary/4 p-2 md:p-4 lg:p-8">
      <p className="text-[18px] leading-[35.6px] font-medium text-neutral-800 md:text-[20px] lg:text-[25px]">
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
              <div className="my-4 flex w-full items-center justify-start gap-4">
                <label
                  htmlFor="profile-image-upload"
                  className="group relative block w-fit cursor-pointer"
                >
                  <div className="pointer-events-none absolute right-0 bottom-0 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                    <FaPen className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <ImageUploader
                    id="profile-image-upload"
                    className="h-[200px] w-[200px] rounded-full bg-primary/10 object-cover transition-opacity group-hover:opacity-90"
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
                  <p className="text-[18px] leading-[30.6px] text-neutral-800 md:text-[15px] lg:text-[20px]">
                    {user?.data?.name ?? "John Doe"}
                  </p>
                  <p className="text-sm leading-[20.6px] font-light text-neutral-800">
                    {user?.data?.type ?? "manager"}
                  </p>
                </div>
              </div>
              <div className="w-full space-y-4">
                {" "}
                <Field name="name">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-primary/40 bg-primary/5 text-sm "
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
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field name="email">
                      {({ field, meta }: FieldProps) => (
                        <PrimaryInput
                          bg="border-primary/40 bg-primary/5 text-sm"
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
                          bg="border-primary/40 bg-primary/5 text-sm"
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
                  <div className="mb-2 text-xs text-amber-600">
                    Contact details cannot be changed. Please contact support if
                    you need to update these.
                  </div>
                </div>
                <Field name="address">
                  {({ field, meta }: FieldProps) => (
                    <PrimaryInput
                      bg="border-primary/40 bg-primary/5 text-sm "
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
                        bg="border-primary/40 w-full bg-primary/4 text-gray-400  "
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
                        bg="border-primary/40 w-full bg-primary/4 text-gray-400 text-sm "
                        type="password"
                        label="Confirm Password"
                        {...field}
                        error={meta.touched && meta.error ? meta.error : ""}
                      />
                    )}
                  </Field>
                </div> */}
              </div>
              <div className="my-12 flex w-full items-center justify-center gap-4 md:justify-end">
                <div className="flex h-auto w-fit flex-col items-center gap-4 md:flex-row">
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
                      <LegacySpinner />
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
