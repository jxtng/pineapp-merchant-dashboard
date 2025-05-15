"use cient";
import Image from "next/image";
import React from "react";
import circleTick from "../../../public/onboardingIcons/CircleTick.svg";
import { PrimaryButton } from "../button/button";
import { useRouter } from "next/navigation";
interface CardProps {
  text?: string | number;
  title?: string | number;
  featureText?: string | number;
}

export const OnboardingCard: React.FC<CardProps> = ({
  title,
  text,
  featureText,
}) => {
  const router = useRouter();
  return (
    <div className="w-[95%]  bg-primary/[27%] md:w-[458px] h-[460px] lg:h-[860px]  relative  flex flex-col items-center font-manrope justify-start  p-4 rounded-[7.4px] border-[0.74px] border-green">
      <p className="text-primary mt-5 text-center font-[700] whitespace-nowrap lg:leading-[48px] leading-[24px] text-[18px] lg:text-[32px]">
        {title}
      </p>
      <p className="w-fit relative top-[20px] lg:top-[50px]  font-[400] text-[16px] lg:text-[24px] text-center leading-[18px] lg:leading-[32px] text-neutral-800">
        {text}
      </p>
      <div className="relative top-[50px] lg:top-[120px]">
        <PrimaryButton variant="green" onClick={() => router.push("/welcome")}>
          <p>Get Started </p>
        </PrimaryButton>
      </div>

      <div className="flex relative lg:px-3 top-[80px] lg:top-[180px] flex-col items-start w-full h-auto">
        <p className="font-[700] text-[16] leading-[18px] lg:text-[24px] lg:leading-[36px]">
          Features
        </p>
        <p className="font-[400] leading-[18px] text-[16px] lg:leading-[27px] lg:text-[18px] text-neutral-800 ">
          {featureText}
        </p>
        {cardFeatures.map((list, i) => {
          return (
            <div
              key={i}
              className="flex flex-row items-start my-2 gap-2 lg:gap-3 lg:my-3"
            >
              <Image
                src={circleTick}
                alt=""
                className="lg:h-auto lg:w-auto  "
              />
              <p className="font-[400] leading-[18px] text-[16px] lg:leading-[27px] lg:text-[18px] text-neutral-800">
                {list}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const cardFeatures = [
  "The Point of Sale Machine(PoS)",
  "An Accounting System",
  "A Human Resource Management System",
];
