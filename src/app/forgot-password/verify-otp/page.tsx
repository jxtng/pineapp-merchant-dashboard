"use client";
import { PrimaryButton } from "@/components/button/button";
import AuthLayout from "@/components/layouts/authLayout";
import LegacySpinner from "@/components/spinner";
import useAuth from "@/hooks/auth/useAuth";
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
    >
      <div className="mb-6 flex flex-col gap-6">
        <label className="text-green">Input Reset Code</label>

        <div className="flex gap-2">
          <OTPInput
            onChange={handleOtpChange}
            value={OTP}
            inputStyle="w-10.75! h-12 border border-gray-500 rounded text-2xl"
            numInputs={6}
            renderSeparator={<span className="inline-block w-2"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>

        <PrimaryButton
          disabled={OTP.length < 6 || verifyMutation.isPending}
          variant="green"
          size="sm"
          onClick={handleVerify}
        >
          {verifyMutation.isPending ? <LegacySpinner /> : "Submit"}
        </PrimaryButton>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <span>Haven't Received Code? </span>
        <Link href="#">Resend</Link>
      </div>
    </AuthLayout>
  );
}
