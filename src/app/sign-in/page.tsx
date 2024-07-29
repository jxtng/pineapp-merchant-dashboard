'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Link from 'next/link';
import { useState } from 'react';

export default function Test() {
  const [formData, setFormData] = useState({
    phone_number: '',
    password: '',
  });
  return (
    <AuthLayout title="Log into your account">
      <main className="flex-col flex gap-3 mb-6">
        <PrimaryInput
          name="phone_number"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="number"
          label="Phone Number"
          value={formData.phone_number}
          onChange={(val: any) =>
            setFormData({ ...formData, phone_number: val.target.value })
          }
          flag
        />

        <PrimaryInput
          name="password"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Password"
          value={formData.password}
          onChange={(val: any) =>
            setFormData({ ...formData, password: val.target.value })
          }
        />
        <div className="flex justify-end">
          <Link href={'#'}>Forgot Password</Link>
        </div>
        <PrimaryButton variant="green" size="sm">
          Login
        </PrimaryButton>
      </main>
    </AuthLayout>
  );
}
