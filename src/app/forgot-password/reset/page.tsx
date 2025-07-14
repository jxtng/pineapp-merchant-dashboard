"use client";
import { Suspense, useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";
import OTPInput from "react-otp-input";
import { useFormik } from "formik";
import { resetPasswordSchema } from "@/src/utils/schemas";
import useAuthQueries from "@/src/hooks/auth/useAuthQueries";
import { useSearchParams } from "next/navigation";

const MerchantNewPasswordPage = () => {
  const { resetPasswordMutation } = useAuthQueries();
  const searchParams = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const form = useFormik({
    initialValues: {
      otp: "",
      new_password: "",
      confirm_password: "",
      identifier: searchParams.get("identifier") ?? "",
    },
    validationSchema: resetPasswordSchema,
    async onSubmit(values) {
      await resetPasswordMutation.mutateAsync(values);
      setShowModal(true);
    },
  });

  return (
    <AuthLayout title="Change Password">
      <form
        onSubmit={form.handleSubmit}
        className="flex-col flex gap-6 mb-6 text-white"
      >
        <div>
          <label className="font-medium text-base text-neutral-800 mb-2">
            OTP
          </label>
          <div className="flex gap-2">
            <OTPInput
              onChange={(otp) => form.setFieldValue("otp", otp)}
              value={form.values.otp}
              inputStyle="!w-[2.6875rem] mx-auto h-[3rem] border border-dark-gray rounded text-2xl text-neutral-800"
              numInputs={6}
              renderSeparator={<span className="w-2 inline-block"></span>}
              renderInput={(props) => <input {...props} />}
            />
          </div>
        </div>
        <div>
          <PrimaryInput
            name="new_password"
            variant="plain"
            size="lg"
            type="password"
            label="New Password"
            value={form.values.new_password}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            error={
              form.touched.new_password && !!form.errors.new_password
                ? form.errors.new_password
                : ""
            }
          />
          <PasswordRequirements password={form.values.new_password} />
        </div>

        <PrimaryInput
          name="confirm_password"
          variant="plain"
          size="lg"
          type="password"
          label="Confirm Password"
          value={form.values.confirm_password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          error={
            form.touched.confirm_password && !!form.errors.confirm_password
              ? form.errors.confirm_password
              : ""
          }
        />

        <PrimaryButton
          disabled={
            !form.values.new_password ||
            !form.values.confirm_password ||
            form.isSubmitting
          }
          variant="green"
          size="sm"
          type="submit"
        >
          {form.isSubmitting ? <Spinner /> : "Submit"}
        </PrimaryButton>
      </form>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-neutral-800 bg-opacity-50 backdrop-blur">
          <div className="bg-white px-6 py-14 rounded-[1.125rem] shadow-lg text-center w-full max-w-2xl">
            <div className="bg-primary-light p-6 sm:p-10 rounded-full mx-auto mb-10 w-fit">
              <FaCheck className="text-white w-6 sm:w-8 h-auto" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-4 uppercase">
              Password Reset Successful!
            </h2>
            <p className="text-neutral-800 mb-6 text-lg">
              You can now login with your new password
            </p>
            <div className="w-full max-w-sm mx-auto">
              <Link href="/sign-in">
                <PrimaryButton variant="green" size="sm">
                  Proceed to Login
                </PrimaryButton>
              </Link>
            </div>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};

export default function MerchantNewPasswordPageWrapper() {
  return (
    <Suspense fallback={<Spinner />}>
      <MerchantNewPasswordPage />
    </Suspense>
  );
}
