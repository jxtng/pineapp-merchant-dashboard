import closeIcon from "@/src/assets/close-circle.svg";
import Image from "next/image";
import { PrimaryButton } from "../button/button";
interface ModalCardProps {
  onContinue: () => void;
  onCancel: () => void;
}
export const ModalCard = ({ onContinue, onCancel }: ModalCardProps) => {
  return (
    <div className="bg-white flex flex-col gap-8 items-center py-10 px-4 sm:px-8 w-full max-sm:mx-4 rounded-2xl border-primary/50 border shadow-md sm:max-w-2xl relative">
      <button
        type="button"
        title="Close"
        onClick={onCancel}
        className="absolute top-4 right-4 sm:top-6 sm:right-6"
      >
        <Image src={closeIcon} alt="close" className="size-8" />
      </button>
      <p className="text-primary font-bold text-center text-2xl">
        Dear Business Owner!
      </p>
      <p className=" font-normal leading-normal text-center text-lg">
        Please note that it is highly mandatory to complete this onboarding
        process once it is started, the next phase of the process requires some
        secondary details, and it is required for you to input the details
        accurately.
      </p>
      <div className="flex gap-3 items-center justify-end">
        <PrimaryButton variant="green" onClick={onContinue}>
          Continue
        </PrimaryButton>
        <PrimaryButton variant="transparent" onClick={onCancel}>
          Cancel
        </PrimaryButton>
      </div>
    </div>
  );
};
