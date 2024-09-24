'use client';
import AuthLayout from '@/src/components/layouts/authLayout';
import useAuth from '@/src/hooks/auth/useAuth';
import SignIn from '../SignIn';

export default function MerchantSignin() {
  const { loginForm, loginMutation } = useAuth();

  return (
    <AuthLayout title="Log into your account" role="merchant">
      <SignIn />
    </AuthLayout>
  );
}
