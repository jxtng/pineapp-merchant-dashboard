"use client";
import Link from "next/link";
import { useState } from "react";
import { PrimaryButton } from "../components/button/button";
import { OnBoardingLayout } from "../components/layouts/onBoardingLayout";
import { useModal } from "../components/modals/modal";
import SlideIndicator from "../components/slide/slideIndicator";
import SlideShow from "../components/slide/slider";

export default function Home() {
  const { isOpen, openModal, closeModal } = useModal();
  const slideData = [
    "Follow the steps to complete the process. Don't worry, it's totally free.",
    "Simplify Your Business & Support Enugu with the Purchase Tax Software.",
    "Effortless Purchase Tax Compliance. Automate Tax Collection & Reporting with the Purchase Tax Software.",
  ];

  const [currentSlide, setCurrentSlide] = useState<number>(0);

  return (
    <OnBoardingLayout>
      <div className="flex flex-col  p-4 items-center w-full font-manrope">
        <p className="text-[24px]   mt-4font-[400] text-center text-text-black leading-[34px]">
          Welcome to
        </p>
        <p className="font-bold leading-[60px] text-center text-[40px] text-text-black">
          EIRS PORTAL
        </p>
        <p className="text-[24px] w-[65%] px-4 leading-[36px] font-[400] text-[#66676B] text-center">
          It is mandatory for all business owners to get their services enrolled
          and onboarded.
        </p>

        <div className="h-[2px] bg-gray border-gray  w-[20%] my-[4rem]"></div>
        <SlideShow
          slides={slideData}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />

        <Link href="/sign-in" className="flex flex-col mb-[3rem] mt-[2rem]">
          <PrimaryButton>Go To Login</PrimaryButton>
        </Link>
        <SlideIndicator
          currentSlide={currentSlide}
          totalSlides={slideData.length}
        />
      </div>
    </OnBoardingLayout>
  );
}
