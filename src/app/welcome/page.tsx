'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { OnBoardingLayout } from '@/src/components/layouts/onBoardingLayout';
import SlideIndicator from '@/src/components/slide/slideIndicator';
import SlideShow from '@/src/components/slide/slider';
import { businessNameAtom } from '@/src/store/uiAtoms';
import { useAtomValue } from 'jotai';
import Link from 'next/link';
import { useState } from 'react';

export default function Welcome() {
  const businessName = useAtomValue(businessNameAtom);
  const slideData = [
    "Follow the steps to complete the process Don't worry, its totally free",
    'Simplify Your Business & Support Enugu with the Purchase Tax Software',
    'Effortless Purchase Tax Compliance, Automate Tax Collection & Reporting with the Purchase Tax Software',
  ];

  const [currentSlide, setCurrentSlide] = useState<number>(0);

  return (
    <OnBoardingLayout>
      <div className="flex flex-col  p-4 items-center w-full font-manrope">
        <p className="text-[24px]   mt-4font-[400] text-center text-text-black leading-[34px]">
          Welcome to
        </p>
        <p className="font-bold leading-[60px] text-center text-[40px] text-text-black">
          Welcome to {businessName?.replace(/-/g, ' ')} PORTAL
        </p>
        <p className="text-[24px] w-[65%] px-4 leading-[36px] font-[400] text-[#66676B] text-center">
          It is mandatory for all business owners to get their services enrolled
          and onboarded
        </p>

        <div className="h-[2px] bg-gray border-gray  w-[20%] my-[4rem]"></div>
        <SlideShow
          slides={slideData}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />

        <Link
          href={`/sign-in/business/${businessName.split(' ').join('_')}`}
          className="flex flex-col mb-[3rem] mt-[2rem]"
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
