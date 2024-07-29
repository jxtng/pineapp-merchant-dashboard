'use client';

import { PrimaryButton } from '@/src/components/button/button';
import AuthLayout from '@/src/components/layouts/authLayout';
import { registerNumber } from '@/src/store/uiAtoms';
import { useAtom } from 'jotai';
import { useState } from 'react';
import OTPInput from 'react-otp-input';
import bgPattern from '@/src/assets/auth-pattern-2.png';
import Image from 'next/image';
import logo from '@/src/assets/logo.png';
import { FaCheck } from 'react-icons/fa6';
import { useRouter } from 'next/navigation';

export default function Test() {
  const [phoneNumber] = useAtom(registerNumber);
  const router = useRouter();
  const [OTP, setOTP] = useState('');
  const [view, setView] = useState('main');
  function handleChange(OTP: string) {
    setOTP(OTP);
  }
  return view === 'main' ? (
    <AuthLayout title="Verify Phone Number">
      <p className="mb-6 text-[#10375C]">
        Input Code sent to {phoneNumber.substring(0, 3)} ********
      </p>
      <div className="flex-col flex gap-3 mb-6">
        <div className="otp">
          <OTPInput
            onChange={handleChange}
            value={OTP}
            inputStyle="!w-[2.6875rem] h-[3rem] border border-[#5F7992] rounded-[4px]"
            numInputs={6}
            renderSeparator={<span className="w-2 inline-block"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>
        <PrimaryButton
          disabled={OTP.length < 6}
          onClick={() => setView('success')}
          variant="green"
          size="sm"
        >
          Submit
        </PrimaryButton>
      </div>
    </AuthLayout>
  ) : (
    <div className="h-screen w-full relative">
      <div className="flex absolute top-0 left-1/2 -translate-x-1/2">
        <Image
          className="flex h-auto object-contain w-auto"
          src={bgPattern}
          alt="Enugu SIRS"
        />
        <Image
          className="flex h-auto object-contain w-auto -ml-6"
          src={bgPattern}
          alt="Enugu SIRS"
        />
      </div>
      <div className="h-screen pt-[60px] flex flex-col justify-between items-center gap-20">
        <Image
          className="flex h-[5.9375rem] w-auto mx-auto"
          src={logo}
          alt="Enugu SIRS"
        />
        <div className="text-center space-y-6 mb-auto">
          <div className="h-[6.5625rem] w-[6.5625rem] rounded-full flex items-center justify-center bg-light-green mx-auto">
            <FaCheck className="text-[34.42px] text-white" />
          </div>
          <h1 className="font-extrabold text-[2rem] leading-[2.8rem]">
            Phone Number Verified
          </h1>
          <p className="text-text-black text-2xl">
            Congratulations your Phone Number have been successfully Verified
          </p>
          <div className="max-w-[23.875rem] mx-auto">
            <PrimaryButton
              disabled={OTP.length < 6}
              onClick={() => router.push('/sign-in')}
              variant="green"
              size="sm"
            >
              Proceed to Log in
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
