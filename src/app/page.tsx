'use client';
import { PrimaryButton } from '../components/button/button';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen grid place-items-center">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <PrimaryButton onClick={() => router.push('/register')}>
            Register
          </PrimaryButton>
          <PrimaryButton
            variant="transparent"
            onClick={() => router.push('/sign-in/merchant')}
          >
            Signin as Merchant
          </PrimaryButton>
          <PrimaryButton
            variant="transparent"
            onClick={() => router.push('/sign-in/admin')}
          >
            Signin as Admin
          </PrimaryButton>
          <PrimaryButton
            variant="transparent"
            onClick={() => router.push('/sign-in/super-admin')}
          >
            Signin as Super Admin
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
