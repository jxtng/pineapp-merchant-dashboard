import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { useAtomValue } from "jotai";
import { businessNameAtom } from "@/src/store/uiAtoms";

import { PrimaryButton } from "../button/button";
import Clock from "../clock";

import { classNames } from "@/src/utils/function";

import adminbgPattern1 from "@/src/assets/admin-pattern.png";
import adminbgPattern2 from "@/src/assets/admin-pattern2.png";
import bgPattern1 from "@/src/assets/auth-pattern-1.svg";
import bgPattern2 from "@/src/assets/auth-pattern-2.png";
import esirsLogo from "@/src/assets/logo.png";
import logo from "@/src/assets/logo.svg";

const AuthLayout = ({
  children,
  title = "Register here",
  subTitle,
  role,
  params,
  showClock,
}: {
  children: ReactNode;
  title?: string;
  role?: string;
  params?: { slug: any };
  subTitle?: string;
  showClock?: boolean;
}) => {
  const businessName = useAtomValue(businessNameAtom);
  const name =
    params?.slug?.length >= 2
      ? params?.slug[1]?.replace(/_/g, " ")
      : businessName;
  console.log({ name });

  return (
    <main className="flex h-screen w-full">
      {role === "admin" && (
        <div className="fixed top-0 right-0 overflow-hidden">
          <Image
            className="flex h-auto object-contain  "
            src={adminbgPattern2}
            alt=""
          />
        </div>
      )}

      {role !== "admin" && (
        <section className="relative hidden lg:grid place-items-center text-center bg-gradient-to-tr from-green from-[68.32%] to-[#299B4A] to-[113.48%] px-6 flex-1 min-w-[18.75rem]">
          <div className="absolute top-0 right-0 w-[50%] overflow-hidden">
            <Image
              className="flex h-auto object-contain  "
              src={bgPattern2}
              alt=""
            />
          </div>

          <div className="max-w-2xl mx-auto text-2xl xl:text-[2rem] leading-normal">
            <span className="text-white font-manrope">Welcome to the</span>

            <h1 className="text-[#FFD235] font-bold capitalize">
              {role === "super"
                ? "ESIRS Dashboard"
                : name
                ? `${name} Platform`
                : "Business Owner Onboarding Platform"}
            </h1>

            <p className="text-xl xl:text-2xl text-[#FAFBFF] mt-6 max-w-xl mx-auto font-normal">
              {role === "super"
                ? "Onboard and track all businesses in Profile and generate necessary data to track sales activities"
                : "Onboard and manage your businesses across your locality. Create profiles and generate essential data to monitor sales activities effortlessly"}
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-[60%] overflow-hidden">
            <Image
              className="flex h-full w-auto object-contain"
              src={bgPattern1}
              alt="Enugu SIRS"
            />
          </div>
        </section>
      )}

      <section
        className={classNames(
          role === "admin" ? "" : "lg:max-w-[41.125rem] flex flex-col",
          showClock ? "md:grid grid-cols-2 xl:grid-cols-5 gap-2" : "",
          "items-center justify-center w-full overflow-y-auto overflow-x-hidden px-[40px] md:px-[80px] h-screen"
        )}
      >
        {showClock && (
          <div className="flex-1 space-y-4 max-md:hidden xl:col-span-2">
            <Clock />
            <div className="max-w-[22.5rem] space-y-4">
              <PrimaryButton rounded variant="transparent">
                Support
              </PrimaryButton>
              <PrimaryButton rounded variant="green">
                Restart System
              </PrimaryButton>
              <PrimaryButton rounded variant="black">
                Turn off
              </PrimaryButton>
            </div>
          </div>
        )}

        <div className={showClock ? "xl:col-span-3" : "w-full"}>
          <div
            className={classNames(
              role === "admin"
                ? "max-w-[48rem] flex-1"
                : "max-w-[23.875rem] flex-1",
              "flex flex-col w-full mx-auto mt-[5rem]"
            )}
          >
            <Link href={"/"}>
              <div className="items-center justify-center flex flex-col w-full">
                {role !== "super" && name ? (
                  <span className="text-lg font-extrabold uppercase font-poppins lg:text-xl">
                    {name}
                  </span>
                ) : (
                  <Image
                    className="flex max-w-60 w-auto object-contain"
                    src={role === "super" ? esirsLogo : logo}
                    alt={role === "super" ? "ESIRS" : "Pine Business Grow"}
                  />
                )}
              </div>
            </Link>

            {role === "admin" ? (
              <div className="bg-[#008B4D] px-[10%] rounded-[3.125rem] text-white py-12">
                <h2 className="font-medium  text-xl lg:text-[2.8125rem] tracking-tight  mb-6 text-center font-poppins">
                  {title}
                </h2>
                <p className="text-center font-poppins mt-6">{subTitle}</p>
                <div className="w-full mt-3 ">{children}</div>
              </div>
            ) : (
              <>
                <h2 className="font-extrabold text-black mt-12 text-xl mb-4">
                  {title}
                </h2>
                <div className="w-full mt-3 ">{children}</div>
              </>
            )}
          </div>

          {role === "admin" && (
            <div className="flex justify-end items-center mt-[2rem]">
              <div className="flex flex-col items-center">
                <span className="text-[#6E4C31] font-medium tracking-tight italic text-[0.625rem]">
                  Powered By
                </span>
                <span className="text-[#6E4C31] font-medium tracking-tight italic text-[0.625rem]">
                  PineAppTech
                </span>
                <span className="text-[#6E4C31] font-medium tracking-tight italic text-[0.625rem]">
                  All Rights Reserved
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {role === "admin" && (
        <div className="fixed bottom-0 left-0 w-[50%] overflow-hidden">
          <Image
            className="flex h-auto object-contain  "
            src={adminbgPattern1}
            alt="Pine"
          />
        </div>
      )}
    </main>
  );
};

export default AuthLayout;
