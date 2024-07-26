import bgPattern from "@/src/assets/onboarding-patter-1.svg";
import bgPattern2 from "@/src/assets/onboarding-pattern-2.svg";
import bgPattern3 from "@/src/assets/onboarding-pattern-3.svg";
import Image from "next/image";
import React, { ReactNode } from "react";

interface OnBoardingLayoutProps {
  children: ReactNode;
  logo?: any;
}

export const OnBoardingLayout: React.FC<OnBoardingLayoutProps> = ({
  children,
  logo,
}) => {
  return (
    <div className="flex flex-col min-h-screen h-full font-manrope items-center justify-center  overflow-hidden w-full relative bg-[#F3FCFC]">
      <Image
        alt=""
        className="absolute overflow-hidden left-0 bottom-0"
        src={bgPattern}
      />
      <Image
        alt=""
        className="absolute overflow-hidden right-0 bottom-0"
        src={bgPattern2}
      />

      <Image
        alt=""
        className="absolute overflow-hidden left-[25%] top-0"
        src={bgPattern3}
      />
      <Image
        alt=""
        className="absolute overflow-hidden right-[25%] top-0"
        src={bgPattern3}
      />
      {logo && <Image alt="" className="   my-[2.3rem]" src={logo} />}
      <div className="flex mb-[5rem]  px-[5%] flex-col w-full items-center h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
};
