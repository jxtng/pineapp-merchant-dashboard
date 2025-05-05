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
          It is mandatory for all business owners to get their services enrolled
          and onboarded. <br /> This is to ensure that all businesses are
          registered and compliant with the tax laws of the state.
        </p>

        <div className="h-[2px] bg-gray border-gray w-[20%] my-[4rem]"></div>
        <SlideShow
          slides={slideData}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />

        <Link href="/onBoarding" className="flex flex-col mb-[3rem] mt-[2rem]">
          <PrimaryButton>Get Started</PrimaryButton>
        </Link>
        <SlideIndicator
          currentSlide={currentSlide}
          totalSlides={slideData.length}
        />
      </div>
    </OnBoardingLayout>
  );
}
