'use client';
import { PrimaryButton } from '../components/button/button';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen grid place-items-center">
      <div className="space-y-4">
        <div className="flex gap-4">
          <PrimaryButton onClick={() => router.push('/register')}>
            Register
          </PrimaryButton>
          <PrimaryButton
            variant="transparent"
            onClick={() => router.push('/sign-in')}
          >
            Signin
          </PrimaryButton>
        </div>
        <PrimaryButton onClick={() => router.push('/home')}>
          Super Admin Dashboard
        </PrimaryButton>
        <PrimaryButton onClick={() => router.push('/admin')}>
          Admin Dashboard
        </PrimaryButton>
        <PrimaryButton onClick={() => router.push('/merchant')}>
          Merchant Dashboard
        </PrimaryButton>
      </div>
    </div>
  );
}
