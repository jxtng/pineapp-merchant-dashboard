import closeIcon from "@/src/assets/close-circle.svg";
import Image from "next/image";
import { PrimaryButton } from "../button/button";
interface ModalCardProps {
  onContinue: () => void;
  onCancel: () => void;
}
export const ModalCard = ({ onContinue, onCancel }: ModalCardProps) => {
  return (
    <div className="bg-white flex flex-col  items-center p-4 w-[60%] rounded-[8px]">
      <div
        onClick={onCancel}
        className="my-5 w-full flex-col flex items-end justify-end"
      >
        <Image src={closeIcon} alt="close" />
      </div>
      <p className="text-green my-4 font-bold text-center text-[24px] leading-[32.7px]">
        Dear Business Owner!
      </p>
      <p className=" font-[400] leading-[24px] text-center text-[18px]">
        Please note that it is highly mandatory to complete this onboarding
        process once it is started, the next phase of the process requires some
        secondary details, and it is required for you to input the details
        accurately.
      </p>

      <p className="text-[#D0342C] my-4 font-bold text-center text-[24px] leading-[32.7px]">
        Warning!!!
      </p>
      <p className=" font-[400] text-center leading-[24px] text-[18px]">
        Failure to input the accurate data will lead to some penalties. Also, be
        informed that this onboarding process is for all business owners and the
        deadline for onboarding is Dec 31st 2024. Failure to onboard will lead
        to some heavy fines payable to our enforcement team.
      </p>
      <div className="flex w-[70%] gap-3 items-center justify-end  mt-[4rem]">
        <PrimaryButton variant="green" onClick={onContinue}>
          Continue
        </PrimaryButton>
        <PrimaryButton variant="transparent" onClick={onCancel}>
          cancel
        </PrimaryButton>
      </div>
    </div>
  );
};
