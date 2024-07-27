'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useModal } from '../components/modals/modal';
import { OnBoardingLayout } from '../components/layouts/onBoardingLayout';
import SlideShow from '../components/slide/slider';
import { PrimaryButton } from '../components/button/button';
import SlideIndicator from '../components/slide/slideIndicator';

export default function Home() {
  const { isOpen, openModal, closeModal } = useModal();
  const slideData = [
    "Follow the steps to complete the process. Don't worry, it's totally free.",
    'Simplify Your Business & Support Enugu with the Purchase Tax Software.',
    'Effortless Purchase Tax Compliance. Automate Tax Collection & Reporting with the Purchase Tax Software.',
  ];

  const [currentSlide, setCurrentSlide] = useState<number>(0);

  return (
    <OnBoardingLayout>
      <div className="flex flex-col  p-4 items-center w-full font-manrope">
        <p className="lg:text-[24px] text-[16px]   mt-4 font-[400] text-center text-text-black leading-[34px]">
          Welcome to
        </p>
        <p className="font-bold lg:leading-[60px] leading-[40px] text-center text-[30px] lg:text-[40px] text-text-black">
          EIRS PORTAL
        </p>
        <p className="text-[15px] lg:text-[24px] w-full lg:w-[65%] px-4 leading-[26px] lg:leading-[36px] font-[400] text-[#66676B] text-center">
          It is mandatory for all business owners to get their services enrolled
          and onboarded.
        </p>

        <div className="h-[2px] bg-gray border-gray w-[40%] lg:w-[20%] my-[2rem] lg:my-[4rem]"></div>
        <SlideShow
          slides={slideData}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />

        <Link
          href="/sign-in"
          className="flex flex-col my-[2rem] lg:mb-[3rem] lg:mt-[2rem]"
        >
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
