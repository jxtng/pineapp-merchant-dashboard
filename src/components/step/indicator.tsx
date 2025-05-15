import correctTick from "@/src/assets/correct.svg";
import Image from "next/image";
import React from "react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  return (
    <div className="flex justify-center px-[4%] lg:px-[1%]  items-center mb-4 relative">
      {Array.from({ length: totalSteps }, (_, index) => (
        <React.Fragment key={index}>
          <div
            className={`step ${index <= currentStep ? "active" : ""} ${
              index !== currentStep
                ? "bg-transparent text-primary"
                : "bg-primary text-white"
            } ${
              index !== currentStep
                ? "border-[2px] border-primary"
                : "border-none"
            } lg:h-[40px] w-[20px] h-[20px] lg:w-[40px] lg:text-base text-xs rounded-[50%] flex items-center justify-center text-center  relative`}
          >
            {index === currentStep ? (
              index + 1
            ) : index <= currentStep ? (
              <Image src={correctTick} alt="correct" />
            ) : currentStep === 2 ? (
              <Image src={correctTick} alt="correct" />
            ) : (
              index + 1
            )}
          </div>
          {index < totalSteps - 1 && (
            <div className="flex-grow border-t-2 h-[2px] bg-primary border-green" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
