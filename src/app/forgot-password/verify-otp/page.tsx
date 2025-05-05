"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";
import { useState } from "react";
import OTPInput from "react-otp-input";

export default function VerifyOtp() {
  const { handleOtpChange, handleVerify, OTP, verifyMutation } = useAuth();
  const [otp, setOtp] = useState(new Array(6).fill(""));

  return (
    <AuthLayout
      title="Forgot Password"
      subTitle="Please enter the OTP sent to your phone number"
      role="merchant"
    >
      <div className="flex-col flex gap-6 mb-6">
        <label className="text-green">Input Reset Code</label>

        <div className="flex gap-2">
          <OTPInput
            onChange={handleOtpChange}
            value={OTP}
            inputStyle="!w-[2.6875rem] h-[3rem] border border-dark-gray rounded text-2xl"
            numInputs={6}
            renderSeparator={<span className="w-2 inline-block"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>

        <PrimaryButton
          disabled={OTP.length < 6 || verifyMutation.isPending}
          variant="green"
          size="sm"
          onClick={handleVerify}
        >
          {verifyMutation.isPending ? <Spinner /> : "Submit"}
        </PrimaryButton>
      </div>

      <div className="flex flex-col items-center mt-12 gap-4">
        <span>Haven't Received Code? </span>
        <Link
          href="#"
          className="hover:underline font-semibold text-primary-light"
        >
          Resend
        </Link>
      </div>
    </AuthLayout>
  );
}
