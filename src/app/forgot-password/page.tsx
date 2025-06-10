"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import { useState } from "react";
import { phoneNumberSchema } from "@/src/utils/schemas";
import useAuthQueries from "@/src/hooks/auth/useAuthQueries";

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
        mode === "email" ? { email } : { phone_number }
      );
    },
  });

  return (
    <AuthLayout
      title="Forgot Password?"
      subTitle="Please enter your phone number to recover your password"
    >
      <form onSubmit={form.handleSubmit} className="flex-col flex gap-6 mb-6">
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
          <PrimaryInput
            name="phone_number"
            variant="plain"
            size="lg"
            type="text"
            label="Phone Number"
            value={form.values.phone_number}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            error={
              form.touched.phone_number && !!form.errors.phone_number
                ? form.errors.phone_number
                : ""
            }
            flag
          />
        )}

        <div className="flex justify-between items-center">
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
          {form.isSubmitting ? <Spinner /> : "Request Confirmation Code"}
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
