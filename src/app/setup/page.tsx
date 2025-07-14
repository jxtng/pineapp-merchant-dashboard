"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";
import Spinner from "@/src/components/spinner";
import useStaffSetup from "@/src/hooks/auth/useStaffSetup";
import { getDecodedJwtToken } from "@/src/hooks/auth/useDecodedJwtToken";
import { useFormik } from "formik";
import * as Yup from "yup";
import { BsCheckCircle } from "react-icons/bs";
import Link from "next/link";
import Cookies from "js-cookie";

const passwordValidationSchema = Yup.object({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /[@$!%*?&_#]/,
      "Password must contain at least one special character (@$!%*?&_#)"
    )
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

export default function StaffSetupWrapper() {
  return (
    <Suspense fallback={<Spinner />}>
      <StaffSetup />
    </Suspense>
  );
}

function StaffSetup() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const source = searchParams.get("source");

  const [isTokenValid, setIsTokenValid] = useState(false);
  const [isCheckingToken, setIsCheckingToken] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const { completeStaffSetup } = useStaffSetup();
  // Check token validity on component mount
  useEffect(() => {
    // Clear any existing auth state that might conflict with setup
    if (token && source) {
      // Clear any existing session cookies/storage to prevent conflicts
      const existingToken = Cookies.get("token");
      if (existingToken && existingToken !== token) {
        Cookies.remove("token", {
          path: "/",
          domain: ".pinebusinessgrow.com",
        });
      }

      // Clear any conflicting auth state
      if (typeof window !== "undefined") {
        const existingAuth = window.localStorage.getItem("auth");
        if (existingAuth) {
          window.localStorage.removeItem("auth");
        }
      }
    }

    if (!token) {
      setIsCheckingToken(false);
      setIsTokenValid(false);
      return;
    }
    try {
      const decoded = getDecodedJwtToken(token);

      // Check if token is expired
      if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
        setIsTokenValid(false);

        if (decoded.exp && decoded.exp * 1000 < Date.now())
          console.error(
            "Token expired at:",
            decoded.exp ? new Date(decoded.exp * 1000) : "No expiration date"
          );
      } else {
        setIsTokenValid(true);
      }
    } catch (error) {
      console.error("Token validation error:", error);
      setIsTokenValid(false);
    } finally {
      setIsCheckingToken(false);
    }
  }, [token, source]);

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: passwordValidationSchema,
    onSubmit: async (values) => {
      if (!token || !source) return;

      try {
        await completeStaffSetup.mutateAsync({
          token,
          source,
          password: values.password,
        });
        setIsSuccess(true);
      } catch (error) {
        console.error("Setup failed:", error);
      }
    },
  });

  // Loading state while checking token
  if (isCheckingToken) {
    return (
      <AuthLayout title="Setting up your account...">
        <div className="flex justify-center py-8">
          <Spinner size="lg" />
        </div>
      </AuthLayout>
    );
  }

  // Invalid token state
  if (!token || !source || !isTokenValid) {
    return (
      <AuthLayout title="Invalid Setup Link">
        <div className="text-center py-8 bg-red-50/50 rounded-2xl p-6 shadow">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-500 text-2xl">⚠️</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Invalid or Expired Link
            </h2>
            <p className="text-gray-600 text-sm">
              The setup link you clicked is either invalid or has expired.
              Please contact your administrator for a new invitation link.
            </p>
          </div>
        </div>
      </AuthLayout>
    );
  }

  // Success state
  if (isSuccess) {
    return (
      <AuthLayout title="Setup Complete!">
        <div className="text-center py-8 bg-green-50/50 rounded-2xl p-6 shadow">
          <div className="mb-6">
            <BsCheckCircle className="size-12 mx-auto mb-4 text-green-500" />
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Account Setup Complete!
            </h2>
            <p className="text-gray-600 mb-6 text-sm">
              Your account has been successfully set up. You can now sign in
              with your credentials and the password you just created.
            </p>
          </div>

          <Link href="/sign-in">
            <PrimaryButton size="sm" className="w-full !text-sm">
              Proceed to Login
            </PrimaryButton>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  // Setup form
  return (
    <AuthLayout
      title="Complete Your Account Setup"
      subTitle="Create a secure password to finish setting up your account"
    >
      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <p className="text-sm text-gray-600 mb-4">
            Please create a secure password for your account.
          </p>
        </div>
        <div>
          <PrimaryInput
            name="password"
            type="password"
            label="Create Password"
            placeholder="Enter your new password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.password && formik.errors.password
                ? formik.errors.password
                : ""
            }
            required
            disabled={completeStaffSetup.isPending}
          />
          {formik.values.password && (
            <PasswordRequirements password={formik.values.password} />
          )}
        </div>
        <div>
          <PrimaryInput
            name="confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Confirm your new password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.confirmPassword && formik.errors.confirmPassword
                ? formik.errors.confirmPassword
                : ""
            }
            required
            disabled={completeStaffSetup.isPending}
          />
        </div>
        <PrimaryButton
          type="submit"
          size="lg"
          className="w-full"
          disabled={
            !formik.isValid ||
            !formik.values.password ||
            !formik.values.confirmPassword ||
            completeStaffSetup.isPending
          }
        >
          {completeStaffSetup.isPending ? (
            <div className="flex items-center justify-center">
              <Spinner size="sm" containerClass="mr-2" />
              Setting up account...
            </div>
          ) : (
            "Complete Setup"
          )}
        </PrimaryButton>
      </form>

      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          By creating an account, you agree to the terms and conditions of your
          organization.
        </p>
      </div>
    </AuthLayout>
  );
}
