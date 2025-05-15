import bgPattern from "@/src/assets/onboarding-patter-1.svg";
import bgPattern2 from "@/src/assets/onboarding-pattern-2.svg";
import bgPattern3 from "@/src/assets/onboarding-pattern-3.svg";
import { authAtom } from "@/src/store/authAtoms";
import { useAtomValue, useSetAtom } from "jotai";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { ReactNode, useState } from "react";
import Modal from "../modals/modal";
import { PrimaryButton } from "../button/button";
import Cookies from "js-cookie";
import { AiOutlineLogout } from "react-icons/ai";

interface OnBoardingLayoutProps {
  children: ReactNode;
  logo?: any;
}

export const OnBoardingLayout: React.FC<OnBoardingLayoutProps> = ({
  children,
  logo,
}) => {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  const setAuth = useSetAtom(authAtom);
  const [showExitModal, setShowExitModal] = useState(false);

  // Handle exiting the onboarding flow
  const handleExit = () => {
    setShowExitModal(true);
  };

  // Confirm exit and clear authentication
  const confirmExit = () => {
    // Clear auth cookies and state
    Cookies.remove("token", {
      path: "/",
      domain: ".pinebusinessgrow.com",
    });
    localStorage.removeItem("auth");
    setAuth(null);

    // Redirect to login
    router.push("/sign-in/business");
  };

  if (!auth || !auth?.isAuthenticated) {
    router.push("/sign-in/business");
    return null; // Return null if not authenticated
  }

  return (
    <div className="flex flex-col min-h-screen h-full font-manrope items-center justify-center overflow-hidden w-full relative bg-[#F3FCFC]">
      {/* Exit button positioned at the top right */}
      <button
        onClick={handleExit}
        className="absolute top-4 right-4 flex items-center gap-2 text-red-600 hover:text-red-800 font-medium px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors z-50"
      >
        <AiOutlineLogout className="text-xl" />
        <span>Exit Onboarding</span>
      </button>
      <Image
        alt=""
        className="absolute overflow-hidden -left-8 bottom-0 lg:left-0 lg:bottom-0 h-[150px] w-[150px] lg:h-auto lg:w-auto "
        src={bgPattern}
      />
      <Image
        alt=""
        className="absolute overflow-hidden -right-8 bottom-0 h-[150px] w-[150px] lg:h-auto lg:w-auto  lg:right-0 lg:bottom-0"
        src={bgPattern2}
      />
      <Image
        alt=""
        className="absolute overflow-hidden w-[100px] h-[100px] lg:w-auto lg:h-auto left-[22%] lg:left-[25%] -top-8 lg:top-0"
        src={bgPattern3}
      />
      <Image
        alt=""
        className="absolute overflow-hidden right-[22%] lg:right-[25%] lg:top-0 -top-8 w-[100px] h-[100px] lg:w-auto lg:h-auto"
        src={bgPattern3}
      />
      {logo && (
        <Image
          alt=""
          className="mt-[1rem] lg:mt-[2.3rem] lg:w-auto h-[80px] w-[80px] lg:h-auto"
          src={logo}
        />
      )}
      <div className="flex mb-[5rem] px-[5%] flex-col w-full items-center h-full overflow-hidden lg:max-w-7xl">
        {children}
      </div>

      {/* Exit confirmation modal */}
      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        className="max-w-md"
      >
        <div className="p-6 text-center">
          <h3 className="text-xl font-bold mb-4">Exit Onboarding?</h3>
          <p className="text-gray-600 mb-6">
            Are you sure you want to exit the onboarding process? You will need
            to sign in again to continue.
          </p>
          <div className="flex justify-end gap-4 *:!text-sm">
            <PrimaryButton
              variant="transparent"
              onClick={() => setShowExitModal(false)}
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton variant="red" onClick={confirmExit}>
              Exit Onboarding
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
};
