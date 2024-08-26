'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useModal } from '../components/modals/modal';
import { OnBoardingLayout } from '../components/layouts/onBoardingLayout';
import SlideShow from '../components/slide/slider';
import { PrimaryButton } from '../components/button/button';
import SlideIndicator from '../components/slide/slideIndicator';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <OnBoardingLayout>
      <div className="space-y-4">
        <div className='flex gap-4'>
          <PrimaryButton onClick={() => router.push('/register')}>
           Register
          </PrimaryButton>
          <PrimaryButton variant='transparent' onClick={() => router.push('/sign-in')}>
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
    </OnBoardingLayout>
  );
}
