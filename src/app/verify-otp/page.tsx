'use client';
import { PrimaryButton } from '@/src/components/button/button';
import AuthLayout from '@/src/components/layouts/authLayout';
import useAuth from '@/src/hooks/auth/useAuth';
import OTPInput from 'react-otp-input';

import Spinner from '@/src/components/spinner';
export default function VerifyOtp() {
  const {
    phoneNumber,
    email,
    OTP,
    handleOtpChange,
    verifyMutation,
    handleVerify,
  } = useAuth();

  return (
    <AuthLayout title="Forgot Password?" role="admin">
      <p className="mb-6 text-center">
        Input Code sent to {phoneNumber?.substring(0, 3)} ******** <br /> and{' '}
        <br /> {email?.substring(0, 3)} ******.com
      </p>
      <div className="flex-col flex gap-3 mb-6 items-center">
        <div className="otp">
          <OTPInput
            onChange={handleOtpChange}
            value={OTP}
            inputStyle="!w-[2.6875rem] h-[3rem] border border-white rounded-[4px] bg-[#008B4D]"
            numInputs={6}
            renderSeparator={<span className="w-2 inline-block"></span>}
            renderInput={(props) => <input {...props} />}
          />
        </div>
        <PrimaryButton
          disabled={OTP.length < 6}
          onClick={handleVerify}
          variant="orange"
          size="sm"
        >
          {verifyMutation.isPending && <Spinner />}
          Submit
        </PrimaryButton>
      </div>
    </AuthLayout>
  );
}
