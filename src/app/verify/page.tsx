"use client";

import bgPattern from "@/assets/auth-pattern-2.png";
import logo from "@/assets/logo.svg";
import AuthLayout from "@/components/layouts/authLayout";
import useAuth from "@/hooks/auth/useAuth";
import Image from "next/image";
import { FaCheck } from "react-icons/fa6";
import OTPInput from "react-otp-input";
import { useSearchParams } from "next/navigation";
import { useAtomValue } from "jotai";
import { viewAtom } from "@/store/uiAtoms";
import { Suspense } from "react";
import LegacySpinner from "@/components/spinner";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function TestWrapper() {
  return (
    <Suspense fallback={<LegacySpinner />}>
      <Test />
    </Suspense>
  );
}

function Test() {
  const {
    phoneNumber,
    email,
    OTP,
    handleOtpChange,
    handleVerify,
    requestOTPMutation,
  } = useAuth();
  const view = useAtomValue(viewAtom);

  const searchParams = useSearchParams();
  const source = searchParams.get("source");
  const isFromLogin = source === "login";

  return view === "main" ? (
    <AuthLayout title="Verify Your Account">
      <p className="mb-6 leading-loose text-[#10375C]">
        {isFromLogin ? (
          <>
            Please enter the verification code sent to{" "}
            {phoneNumber ? (
              <code className="rounded-md bg-gray-200 px-2 py-0.5">
                {phoneNumber}
              </code>
            ) : email ? (
              <code className="rounded-md bg-gray-200 px-2 py-0.5">
                {email}
              </code>
            ) : (
              "your contact"
            )}{" "}
            to complete your login
          </>
        ) : (
          <>
            Input Code sent to{" "}
            <code className="rounded-md bg-gray-200 px-2 py-0.5">
              {phoneNumber}
            </code>{" "}
            {email && (
              <>
                and{" "}
                <code className="rounded-md bg-gray-200 px-2 py-0.5">
                  {email}
                </code>
              </>
            )}{" "}
            to verify your account
          </>
        )}
      </p>
      <div className="mb-6 flex flex-col gap-3">
        <div className="otp">
          <OTPInput
            onChange={handleOtpChange}
            value={OTP}
            inputStyle="w-10.75! h-12 border border-[#5F7992] rounded-[4px]"
            numInputs={6}
            renderSeparator={<span className="inline-block w-2"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Button disabled={OTP.length < 6} onClick={handleVerify}>
            Submit
          </Button>
          <button
            type="button"
            onClick={() => {
              const data: {
                source: "login" | "register";
                phone_number?: string;
                email?: string;
              } = {
                source: isFromLogin ? "login" : "register",
              };
              if (phoneNumber) data.phone_number = phoneNumber;
              if (email) data.email = email;
              requestOTPMutation.mutate(data);
            }}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Didn't receive code? Click to resend
          </button>
        </div>
      </div>
    </AuthLayout>
  ) : (
    <div className="relative h-screen w-full">
      <div className="absolute top-0 left-0 flex overflow-hidden">
        <Image
          className="-ml-40 flex h-auto w-auto object-contain opacity-20"
          src={bgPattern}
          alt=""
        />
        <Image
          className="ml-80 flex h-auto w-auto object-contain opacity-20"
          src={bgPattern}
          alt=""
        />
      </div>

      <div className="flex h-screen flex-col items-center justify-between gap-20 pt-[60px]">
        <Image
          className="z-40 mx-auto flex h-23.75 w-auto"
          src={logo}
          alt="Pine Business Grow"
        />
        <div className="mb-auto space-y-6 text-center">
          <div className="mx-auto flex h-26.25 w-26.25 items-center justify-center rounded-full bg-primary-light">
            <FaCheck className="text-[34.42px] text-white" />
          </div>
          <h1 className="text-[2rem] leading-[2.8rem] font-extrabold">
            {email ? "Email Verified" : "Phone Number Verified"}
          </h1>
          <p className="text-text-neutral-800 text-2xl">
            Congratulations! Your {email ? "email address" : "phone number"} has
            been successfully verified
          </p>
          <div className="mx-auto max-w-80 pt-8">
            <Button asChild>
              <Link href="/sign-in/business">Proceed to Log in</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
