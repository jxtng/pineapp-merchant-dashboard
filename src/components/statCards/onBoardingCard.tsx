import Image from "next/image";
import React from "react";
import circleTick from "../../../public/onboardingIcons/CircleTick.svg";
import { PrimaryButton } from "../button/button";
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
  return (
    <div className="w-full  bg-[#155127]/[27%] md:w-[458px] h-[860px] relative  flex flex-col items-center font-manrope justify-start  p-4 rounded-[7.4px] border-[0.74px] border-green">
      <p className="text-green mt-5 text-center font-[700] whitespace-nowrap leading-[48px] text-[32px]">
        {title}
      </p>
      <p className="w-fit relative top-[50px]  font-[400] text-[24px] text-center leading-[32px] text-[#333333]">
        {text}
      </p>
      <div className="relative top-[120px]">
        <PrimaryButton variant="green">
          <p>Get Started </p>
        </PrimaryButton>
      </div>

      <div className="flex relative px-3 top-[180px] flex-col items-start w-full h-auto">
        <p className="font-[700] text-[24px] leading-[36px]">Features</p>
        <p className="font-[400] leading-[27px] text-[18px] text-[#333333] ">
          {featureText}
        </p>
        {cardFeatures.map((list, i) => {
          return (
            <div key={i} className="flex flex-row items-start gap-3 my-3">
              <Image src={circleTick} alt="" />
              <p>{list}</p>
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
