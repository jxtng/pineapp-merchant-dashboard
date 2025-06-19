"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import PhoneNumberInput from "@/src/components/inputs/PhoneNumberInput";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import { loginFormSchema } from "@/src/schemas/auth.schema";
import { useFormik } from "formik";
import Link from "next/link";
import { useState } from "react";

import { withZodSchema } from "@/src/schemas/schema";

const SignIn = () => {
  const { loginMutation } = useAuth();
  const [loginMethod, setLoginMethod] = useState("phone");
  const form = useFormik({
    initialValues: {
      phone_number: "",
      password: "",
      email: "",
    },
    validate: withZodSchema(loginFormSchema),
    onSubmit: async (values) => {
      const loginData = loginFormSchema.parse(values);
      await loginMutation.mutateAsync(loginData);
    },
  });

  return (
    <form onSubmit={form.handleSubmit} className="flex-col flex gap-6 mb-6">
      {loginMethod === "phone" ? (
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
      ) : (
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
      )}

      <PrimaryInput
        name="password"
        variant="plain"
        size="lg"
        type="password"
        label="Password"
        value={form.values.password}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={
          form.touched.password && !!form.errors.password
            ? form.errors.password
            : ""
        }
      />

      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={() => {
            setLoginMethod(loginMethod === "phone" ? "email" : "phone");
            form.resetForm();
          }}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Use {loginMethod === "phone" ? "email" : "phone number"} instead
        </button>
        <Link href="/forgot-password" className="hover:underline">
          Forgot Password
        </Link>
      </div>

      <PrimaryButton
        disabled={form.isSubmitting}
        variant="green"
        size="sm"
        type="submit"
      >
        {form.isSubmitting ? <Spinner /> : "Login"}
      </PrimaryButton>

      <p className="text-center mt-4">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="hover:underline font-semibold text-green"
        >
          Register Here
        </Link>
      </p>
    </form>
  );
};

export default SignIn;
