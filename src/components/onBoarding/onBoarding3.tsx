"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { OnboardingCard } from "@/src/components/statCards/onBoardingCard";
import Image from "next/image";
import { useRouter } from "next/navigation";
import successTick from "../../../public/onboardingIcons/successTick.svg";
import { useAtomValue } from "jotai";
import { businessNameAtom } from "@/src/store/uiAtoms";
type Props = {};

export const OnBoardingSuccess = (data: any) => {
  const businessName = useAtomValue(businessNameAtom);

  const router = useRouter();
  return (
    <div className="flex flex-col h-full  font-manrope justify-center items-center w-full">
      <div className="flex flex-col my-8 h-full w-full items-center lg:my-6">
        <Image
          src={successTick}
          alt=""
          className="lg:w-[105px] h-[80px] w-[80px] lg:h-[105px]"
        />
      </div>

      <span className="h-auto lg:h-[56px] my-[2rem]  text-[24px] lg:text-[32px]  text-center gap-2 text-primary font-bold leading-[35px] lg:leading-[44px] font-poppins">
        Congratulations
        <span className="h-auto lg:h-[56px] text-[30px] lg:text-[40px] font-bold leading-[35px] lg:leading-[56px] ml-2">
          {data?.data?.data?.merchant?.name ??
            businessName?.replace(/[_-]/g, " ")}
        </span>
      </span>

      <div className="lg:max-w-3xl w-full  flex flex-col items-center ">
        <p className="text-text-neutral-800 text-center leading-relaxed lg:text-xl font-poppins">
          We're excited to have you on board! Your Green Certificate has been
          sent to your registered email. It confirms your tax compliance and
          unlocks Pine Business Grow's tools to enhance your business efficiency
          by 400%. We look forward to your success!
          <br />
          <br />
          Warm regards,
          <br />
          <span className="font-semibold italic">
            The Pine Business Grow Team
          </span>
        </p>
      </div>

      <div className="flex flex-col mt-[5rem] mb-[3rem] w-fit ">
        <PrimaryButton variant="transparent" onClick={() => router.push("/")}>
          Go to Dashboard
        </PrimaryButton>
      </div>

      {/* DISABLED, no need... for now. */}
      {/* <div className="flex flex-col gap-[2rem] lg:gap-[4rem] lg:flex-row w-full justify-center items-center ">
        <OnboardingCard
          featureText="This includes a simpler versions of:"
          title="Basic/Simple ERP Package"
          text="A Simpler versions of the ERP for a small scale business,with a maximun of 30 staff"
        />
        <OnboardingCard
          featureText="This includes a Larger versions of:"
          title="Premium/Large ERP Package"
          text="A Large versions of the ERP for a Large scale business, with 30 staff and above"
        />
      </div> */}
    </div>
  );
};
