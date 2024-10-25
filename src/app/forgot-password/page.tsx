'use client';
import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Spinner from '@/src/components/spinner';
import useAuth from '@/src/hooks/auth/useAuth';
import Link from 'next/link';

export default function ForgotPassword() {
  const { forgotPasswordForm, forgotPasswordMutation } = useAuth();

  return (
    <AuthLayout
      title="Forgot Password?"
      subTitle="Please enter your email to recover your password"
      role="admin"
    >
      <form
        onSubmit={forgotPasswordForm.handleSubmit}
        className="flex-col flex gap-3 mb-6"
      >
        <PrimaryInput
          name="email"
          labelVariant="white"
          variant="white"
          size="lg"
          type="text"
          placeholder="Enter your Email"
          label="Email Address"
          value={forgotPasswordForm.values.email}
          onChange={forgotPasswordForm.handleChange}
          onBlur={forgotPasswordForm.handleBlur}
          error={
            forgotPasswordForm.touched.email &&
            !!forgotPasswordForm.errors.email
              ? forgotPasswordForm.errors.email
              : ''
          }
        />
        <PrimaryButton
          disabled={
            !forgotPasswordForm.values.email || forgotPasswordForm.isSubmitting
          }
          variant="orange"
          size="sm"
          type="submit"
        >
          {forgotPasswordMutation.isPending ? <Spinner /> : 'Submit'}
        </PrimaryButton>
      </form>
      <div className="text-center pt-[6.25rem]">
        <span>
          Back to{' '}
          <Link href="#" className="font-bold">
            Login
          </Link>
        </span>
      </div>
    </AuthLayout>
  );
}
