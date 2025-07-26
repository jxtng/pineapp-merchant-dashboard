"use client";
import { PrimaryButton } from "@/components/button/button";
import { PrimaryInput } from "@/components/inputs/input";
import AuthLayout from "@/components/layouts/authLayout";
import LegacySpinner from "@/components/spinner";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import { useState } from "react";
import { phoneNumberSchema } from "@/lib/schemas";
import useAuthQueries from "@/hooks/auth/useAuthQueries";
import PhoneNumberInput from "@/components/inputs/PhoneNumberInput";

export default function ForgotPassword() {
  const { forgotPasswordMutation } = useAuthQueries();

  const [mode, setMode] = useState<"email" | "phone">("email");
  const form = useFormik({
    initialValues: { email: "", phone_number: "" },
    validationSchema:
      mode === "email"
        ? Yup.object({ email: Yup.string().email() })
        : Yup.object({ phone_number: phoneNumberSchema }),
    async onSubmit({ email, phone_number }) {
      await forgotPasswordMutation.mutateAsync(
        mode === "email" ? { email } : { phone_number },
      );
    },
  });

  return (
    <AuthLayout
      title="Forgot Password?"
      subTitle="Please enter your phone number to recover your password"
    >
      <form onSubmit={form.handleSubmit} className="mb-6 flex flex-col gap-6">
        {mode === "email" ? (
          <PrimaryInput
            name="email"
            variant="plain"
            size="lg"
            type="email"
            label="Email"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            error={
              form.touched.email && !!form.errors.email ? form.errors.email : ""
            }
          />
        ) : (
          <PhoneNumberInput
            label="Phone Number"
            onBlur={form.handleBlur}
            onChange={(val) => form.setFieldValue("phone_number", val)}
            error={
              form.touched.phone_number && !!form.errors.phone_number
                ? form.errors.phone_number
                : ""
            }
          />
        )}

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode(mode === "phone" ? "email" : "phone")}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Use {mode === "phone" ? "email" : "phone number"} instead
          </button>
        </div>

        <PrimaryButton
          disabled={form.isSubmitting}
          variant="green"
          size="sm"
          type="submit"
        >
          {form.isSubmitting ? <LegacySpinner /> : "Request Confirmation Code"}
        </PrimaryButton>
      </form>

      <div className="mt-11 text-center">
        <span>
          Don't have an account? <Link href="/register">Register Here</Link>
        </span>
      </div>
    </AuthLayout>
  );
}
