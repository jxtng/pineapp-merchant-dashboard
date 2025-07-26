"use client";
import { Suspense, useState } from "react";
import { PrimaryInput } from "@/components/inputs/input";
import AuthLayout from "@/components/layouts/authLayout";
import LegacySpinner from "@/components/spinner";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";
import { PasswordRequirements } from "@/components/inputs/PasswordRequirements";
import OTPInput from "react-otp-input";
import { useFormik } from "formik";
import { resetPasswordSchema } from "@/lib/schemas";
import useAuthQueries from "@/hooks/auth/useAuthQueries";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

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
        className="mb-6 flex flex-col gap-6 text-white"
      >
        <div>
          <label className="mb-2 text-base font-medium text-neutral-800">
            OTP
          </label>
          <div className="flex gap-2">
            <OTPInput
              onChange={(otp) => form.setFieldValue("otp", otp)}
              value={form.values.otp}
              inputStyle="w-10.75! mx-auto h-12 border border-gray-500 rounded text-2xl text-neutral-800"
              numInputs={6}
              renderSeparator={<span className="inline-block w-2"></span>}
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

        <Button
          disabled={!form.values.new_password || !form.values.confirm_password}
          isLoading={form.isSubmitting}
          type="submit"
        >
          Submit
        </Button>
      </form>

      {showModal && (
        <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-neutral-800 backdrop-blur">
          <div className="w-full max-w-2xl rounded-[1.125rem] bg-white px-6 py-14 text-center shadow-lg">
            <div className="mx-auto mb-10 w-fit rounded-full bg-primary-light p-6 sm:p-10">
              <FaCheck className="h-auto w-6 text-white sm:w-8" />
            </div>
            <h2 className="mb-4 text-2xl font-bold text-primary uppercase">
              Password Reset Successful!
            </h2>
            <p className="mb-6 text-lg text-neutral-800">
              You can now login with your new password
            </p>
            <div className="mx-auto w-full max-w-sm">
              <Button asChild>
                <Link href="/sign-in">Proceed to Login</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};

export default function MerchantNewPasswordPageWrapper() {
  return (
    <Suspense fallback={<LegacySpinner />}>
      <MerchantNewPasswordPage />
    </Suspense>
  );
}
