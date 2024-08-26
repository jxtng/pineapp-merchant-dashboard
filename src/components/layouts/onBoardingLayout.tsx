import bgPattern from '@/src/assets/onboarding-patter-1.svg';
import bgPattern2 from '@/src/assets/onboarding-pattern-2.svg';
import bgPattern3 from '@/src/assets/onboarding-pattern-3.svg';
import { authAtom } from '@/src/store/authAtoms';
import { notify } from '@/src/utils/function';
import { useAtomValue } from 'jotai';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { ReactNode } from 'react';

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
  console.log(auth);
  if (!auth || !auth?.isAuthenticated) {
    console.log({ auth, isAuth: !auth || !auth?.isAuthenticated });
    router.push('/sign-in');
    notify('please sign in first to access this page', { type: 'error' });
    return null; // Return null if not authenticated
  }
  return (
    <div className="flex flex-col min-h-screen h-full font-manrope items-center justify-center  overflow-hidden w-full relative bg-[#F3FCFC]">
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
          className="my-[1rem] lg:my-[2.3rem] lg:w-auto h-[80px] w-[80px] lg:h-auto"
          src={logo}
        />
      )}
      <div className="flex mb-[5rem]  lg:px-[5%] flex-col w-full items-center h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
};
