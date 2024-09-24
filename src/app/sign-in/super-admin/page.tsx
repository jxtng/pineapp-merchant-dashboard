'use client';
import AuthLayout from '@/src/components/layouts/authLayout';
import SignIn from '../SignIn';

export default function SuperAdminSignin() {
  return (
    <AuthLayout title="Log into your account" role="super">
      <SignIn />
    </AuthLayout>
  );
}
