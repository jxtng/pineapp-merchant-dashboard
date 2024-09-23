import bgPattern1 from "@/src/assets/auth-pattern-1.svg";
import bgPattern2 from "@/src/assets/auth-pattern-2.png";
import logo from "@/src/assets/logo.svg";
import Image from "next/image";
import { ReactNode } from "react";
const AuthLayout = ({
  children,
  title = "Register here",
}: {
  children: ReactNode;
  title?: string;
}) => {
  return (
    <main className="flex h-screen">
      <section className="relative hidden md:grid place-items-center text-center bg-gradient-to-tr from-green from-[68.32%] to-[#299B4A] to-[113.48%] px-6 flex-1 min-w-[18.75rem]">
        <div className="absolute top-0 right-0 w-[50%] overflow-hidden">
          <Image
            className="flex h-auto object-contain  "
            src={bgPattern2}
            alt="Pine"
          />
        </div>
        <div className="max-w-[41.3125rem] mx-auto text-[2rem] leading-normal">
          <span className=" text-white">Welcome to the</span>
          <h1 className="text-[#FFD235] font-bold">
            Business Owner Onboarding Platform
          </h1>
          <p className="text-2xl text-[#FAFBFF] mt-6 font-normal max-w-[36.25rem] mx-auto">
            Onboard and manage your businesses across Enugu State. Create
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
      <section className="md:max-w-[41.125rem] items-center justify-center flex flex-col w-full  overflow-y-auto overflow-x-hidden px-[40px] md:px-[80px] h-screen">
        <div className="max-w-[23.875rem] flex flex-col w-full mx-auto mt-[5rem] ">
          <div className="items-center justify-center mb-8 flex  flex-col w-full">
            <Image className="flex " src={logo} alt="Enugu SIRS" />
          </div>

          <h2 className="font-extrabold mt-12 text-text-black text-xl tracking-tight  mb-6">
            {title}
          </h2>
          <div className="w-full mt-3 ">{children}</div>
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
