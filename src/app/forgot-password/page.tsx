"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";

export default function ForgotPassword() {
  const { forgotPasswordPhoneForm, forgotPasswordMutation } = useAuth();

  return (
    <AuthLayout
      title="Forgot Password?"
      subTitle="Please enter your phone number to recover your password"
      role="merchant"
    >
      <form
        onSubmit={forgotPasswordPhoneForm.handleSubmit}
        className="flex-col flex gap-6 mb-6"
      >
        <PrimaryInput
          name="phone_number"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="text"
          label="Phone Number"
          value={forgotPasswordPhoneForm.values.phone_number}
          onChange={forgotPasswordPhoneForm.handleChange}
          onBlur={forgotPasswordPhoneForm.handleBlur}
          error={
            forgotPasswordPhoneForm.touched.phone_number &&
            !!forgotPasswordPhoneForm.errors.phone_number
              ? forgotPasswordPhoneForm.errors.phone_number
              : ""
          }
          flag
        />

        <PrimaryButton
          disabled={
            !forgotPasswordPhoneForm.values.phone_number ||
            forgotPasswordPhoneForm.isSubmitting
          }
          variant="green"
          size="sm"
          type="submit"
        >
          {forgotPasswordMutation.isPending ? (
            <Spinner />
          ) : (
            "Request Confirmation Code"
          )}
        </PrimaryButton>
      </form>

      <div className="text-center mt-11">
        <span>
          Don't have an account?{" "}
          <Link
            href="/register"
            className="hover:underline font-semibold text-green"
          >
            Register Here
          </Link>
        </span>
      </div>
    </AuthLayout>
  );
}
