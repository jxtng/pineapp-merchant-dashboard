import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAtomValue } from "jotai";
import { businessNameAtom } from "@/src/store/uiAtoms";

import bgPattern1 from "@/src/assets/auth-pattern-1.svg";
import bgPattern2 from "@/src/assets/auth-pattern-2.png";
import logo from "@/src/assets/logo.svg";

const AuthLayout = ({
  children,
  title = "Register here",
  subTitle,
  params,
}: {
  children: ReactNode;
  title?: string;
  params?: { slug: any };
  subTitle?: string;
}) => {
  const pathname = usePathname();
  const businessName = useAtomValue(businessNameAtom);
  const name =
    params?.slug?.length >= 2
      ? params?.slug[1]?.replace(/_/g, " ")
      : businessName;

  // Show business name platform text only on sign-in pages
  const isLoginPage = pathname?.startsWith("/sign-in");

  return (
    <main className="flex h-screen w-full">
      <section className="relative hidden lg:grid place-items-center text-center bg-primary-dark px-6 flex-1 min-w-[18.75rem]">
        <div className="absolute top-0 right-0 w-[50%] overflow-hidden">
          <Image
            className="flex h-auto object-contain"
            src={bgPattern2}
            alt=""
          />
        </div>

        <div className="max-w-2xl mx-auto text-2xl xl:text-[2rem] leading-normal">
          <span className="text-white font-manrope">Welcome to the</span>

          <h1 className="text-[#FFD235] font-bold capitalize">
            {isLoginPage && name
              ? `${name} Platform`
              : "Business Owner Onboarding Platform"}
          </h1>

          <p className="text-xl xl:text-2xl text-[#FAFBFF] mt-6 max-w-xl mx-auto font-normal">
            Onboard and manage your businesses across your locality. Create
            profiles and generate essential data to monitor sales activities
            effortlessly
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

      <section className="lg:max-w-[41.125rem] flex flex-col items-center justify-center w-full overflow-y-auto overflow-x-hidden px-[40px] md:px-[80px] h-screen">
        <div className="w-full">
          <div className="max-w-[23.875rem] flex-1 flex flex-col w-full mx-auto mt-[5rem]">
            <Link href={"/"}>
              <div className="items-center justify-center flex flex-col w-full">
                {name && isLoginPage ? (
                  <span className="text-lg font-semibold capitalize font-poppins lg:text-xl">
                    {name.toLowerCase()}
                  </span>
                ) : (
                  <Image
                    className="flex max-w-60 w-auto object-contain"
                    src={logo}
                    alt={"Pine Business Grow"}
                  />
                )}
              </div>
            </Link>

            <h2 className="font-bold text-neutral-800 mt-12 text-xl mb-4 text-center">
              {title}
            </h2>
            <div className="w-full mt-3 pb-4">{children}</div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
