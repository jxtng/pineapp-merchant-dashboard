"use client";

import React from "react";
import { OnBoardingForm1, OnboardingForm2, OnBoardingSuccess } from "../../screens/onBoarding/onBoarding1";

type Props = {};

export default function Onboarding(props: Props) {
  return (
    <div className="flex flex-col items-center w-full h-full bg-white justify-center ">
      <OnBoardingSuccess />
    </div>
  );
}
