"use client";

import { PrimaryButton } from "@/src/components/button/button";
import { OnBoardingLayout } from "@/src/components/layouts/onBoardingLayout";
import SlideIndicator from "@/src/components/slide/slideIndicator";
import SlideShow from "@/src/components/slide/slider";
import { businessNameAtom } from "@/src/store/uiAtoms";
import { useAtomValue } from "jotai";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authAtom } from "@/src/store/authAtoms";
import { FaSignOutAlt } from "react-icons/fa";
import Cookies from "js-cookie";

export default function Welcome() {
  const businessName = useAtomValue(businessNameAtom);
  const router = useRouter();
  const auth = useAtomValue(authAtom);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  // Redirect if onboarding is already completed
  useEffect(() => {
    if (auth?.isOnboardingCompleted) {
      router.push("/");
    }
  }, [auth?.isOnboardingCompleted, router]);

  // If we're checking onboarding status, show nothing
  if (auth?.isOnboardingCompleted) {
    return null;
  }

  // Function to handle exiting the welcome page
  const handleExit = () => {
    if (
      window.confirm(
        "Are you sure you want to exit and return to login? You'll need to sign in again."
      )
    ) {
      // Clear auth cookies and state
      localStorage.removeItem("auth");
      Cookies.remove("token", {
        path: "/",
        domain: ".pinebusinessgrow.com",
      });
      router.push("/sign-in/business");
    }
  };

  const slideData = [
    "Follow the guided steps to complete your registration—it's fast, seamless, and completely free.",
    "Our platform helps you manage your services efficiently while contributing to your state's economic growth.",
    "Automate Tax Collection & Reporting, Ensure Effortless Purchase Tax Compliance Streamline Your Business with Ease.",
  ];

  return (
    <OnBoardingLayout>
      <div className="flex flex-col p-4 items-center w-full font-manrope">
        <p className="text-[24px] mt-4 font-[400] text-center text-text-neutral-800 leading-[34px]">
          Welcome to
        </p>
        <p className="font-bold leading-[60px] text-center text-[40px] text-text-neutral-800 uppercase">
          Pine Business Grow Portal
        </p>
        <p className="text-[24px] w-[65%] px-4 leading-[36px] font-[400] text-[#66676B] text-center">
          Kindly complete your onboarding to start managing your business
        </p>
        <div className="h-[2px] bg-gray border-gray w-[20%] my-[4rem]"></div>
        <SlideShow
          slides={slideData}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />{" "}
        <div className="flex flex-col items-center gap-4 mb-[3rem] mt-[2rem]">
          <Link href="/onBoarding" className="w-full">
            <PrimaryButton>Get Started</PrimaryButton>
          </Link>
          <div className="flex justify-center gap-6 w-full">
            <button
              onClick={() => router.push("/")}
              className="text-green-600 hover:text-green-800 font-medium text-base py-2"
            >
              Skip for now
            </button>
            <button
              onClick={handleExit}
              className="text-red-600 hover:text-red-800 font-medium text-base py-2 flex items-center gap-1"
            >
              <FaSignOutAlt size={14} />
              Exit to Login
            </button>
          </div>
        </div>
        <SlideIndicator
          currentSlide={currentSlide}
          totalSlides={slideData.length}
        />
      </div>
    </OnBoardingLayout>
  );
}
