"use client";

import bgPattern from "@/src/assets/auth-pattern-2.png";
import logo from "@/src/assets/logo.svg";
import { PrimaryButton } from "@/src/components/button/button";
import AuthLayout from "@/src/components/layouts/authLayout";
import useAuth from "@/src/hooks/auth/useAuth";
import Image from "next/image";
import { FaCheck } from "react-icons/fa6";
import OTPInput from "react-otp-input";
import { useSearchParams } from "next/navigation";
import { useAtomValue } from "jotai";
import { viewAtom } from "@/src/store/uiAtoms";
import { Suspense } from "react";
import Spinner from "@/src/components/spinner";

export default function TestWrapper() {
  return (
    <Suspense fallback={<Spinner />}>
      <Test />
    </Suspense>
  );
}

function Test() {
  const {
    phoneNumber,
    email,
    OTP,
    router,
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
      <p className="mb-6 text-[#10375C] leading-loose">
        {isFromLogin ? (
          <>
            Please enter the verification code sent to{" "}
            {phoneNumber ? (
              <code className="bg-gray-200 py-0.5 px-2 rounded-md">
                {phoneNumber}
              </code>
            ) : email ? (
              <code className="bg-gray-200 py-0.5 px-2 rounded-md">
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
            <code className="bg-gray-200 py-0.5 px-2 rounded-md">
              {phoneNumber}
            </code>{" "}
            {email && (
              <>
                and{" "}
                <code className="bg-gray-200 py-0.5 px-2 rounded-md">
                  {email}
                </code>
              </>
            )}{" "}
            to verify your account
          </>
        )}
      </p>
      <div className="flex-col flex gap-3 mb-6">
        <div className="otp">
          <OTPInput
            onChange={handleOtpChange}
            value={OTP}
            inputStyle="!w-[2.6875rem] h-[3rem] border border-[#5F7992] rounded-[4px]"
            numInputs={6}
            renderSeparator={<span className="w-2 inline-block"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>
        <div className="flex flex-col gap-2">
          <PrimaryButton
            disabled={OTP.length < 6}
            onClick={handleVerify}
            variant="green"
            size="sm"
          >
            Submit
          </PrimaryButton>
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
    <div className="h-screen w-full relative">
      <div className="flex absolute top-0 left-0 overflow-hidden">
        <Image
          className="flex h-auto object-contain w-auto opacity-20 -ml-40"
          src={bgPattern}
          alt=""
        />
        <Image
          className="flex h-auto object-contain w-auto opacity-20 ml-80"
          src={bgPattern}
          alt=""
        />
      </div>

      <div className="h-screen pt-[60px] flex flex-col justify-between items-center gap-20">
        <Image
          className="flex h-[5.9375rem] w-auto mx-auto z-40"
          src={logo}
          alt="Pine Business Grow"
        />
        <div className="text-center space-y-6 mb-auto">
          <div className="h-[6.5625rem] w-[6.5625rem] rounded-full flex items-center justify-center bg-primary-light mx-auto">
            <FaCheck className="text-[34.42px] text-white" />
          </div>
          <h1 className="font-extrabold text-[2rem] leading-[2.8rem]">
            {email ? "Email Verified" : "Phone Number Verified"}
          </h1>
          <p className="text-text-neutral-800 text-2xl">
            Congratulations! Your {email ? "email address" : "phone number"} has
            been successfully verified
          </p>
          <div className="max-w-80 mx-auto pt-8">
            <PrimaryButton
              onClick={() => router.push("/sign-in/business")}
              variant="green"
              size="sm"
            >
              Proceed to Log in
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
