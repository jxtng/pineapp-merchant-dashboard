"use client";
import { useState } from "react";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";

const MerchantNewPasswordPage = () => {
  const { resetForm, resetMutation } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetForm.handleSubmit(e);
    setShowModal(true);
  };

  return (
    <AuthLayout title="Change Password" role="merchant">
      <form
        onSubmit={handleSubmit}
        className="flex-col flex gap-6 mb-6 text-white"
      >
        <div>
          <PrimaryInput
            name="password"
            labelVariant="coloured"
            variant="plain"
            size="lg"
            type="password"
            label="New Password"
            value={resetForm.values.password}
            onChange={resetForm.handleChange}
            onBlur={resetForm.handleBlur}
            error={
              resetForm.touched.password && !!resetForm.errors.password
                ? resetForm.errors.password
                : ""
            }
          />
          <PasswordRequirements password={resetForm.values.password} />
        </div>

        <PrimaryInput
          name="confirmPassword"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Confirm Password"
          value={resetForm.values.confirmPassword}
          onChange={resetForm.handleChange}
          onBlur={resetForm.handleBlur}
          error={
            resetForm.touched.confirmPassword &&
            !!resetForm.errors.confirmPassword
              ? resetForm.errors.confirmPassword
              : ""
          }
        />

        <PrimaryButton
          disabled={
            !resetForm.values.password ||
            !resetForm.values.confirmPassword ||
            resetForm.isSubmitting
          }
          variant="green"
          size="sm"
          type="submit"
        >
          {resetMutation.isPending ? <Spinner /> : "Submit"}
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
              <Link href="/login">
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

export default MerchantNewPasswordPage;
