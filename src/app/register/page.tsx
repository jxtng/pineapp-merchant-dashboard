'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Select from '@/src/components/select/select';
import { registerNumber } from '@/src/store/uiAtoms';
import { merchantCategories } from '@/src/utils/mockdata';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function Register() {
  const [, setPhoneNumber] = useAtom(registerNumber);
  const router = useRouter();
  const [formData, setFormData] = useState({
    merchant_category: '',
    phone_number: '',
    password: '',
    confirm_password: '',
  });
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // TODO: Validate and submit form data
    e.preventDefault();
    setPhoneNumber(formData.phone_number);
    router.push('/verify');
  };
  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="flex-col flex gap-3 mb-6">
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
          required={true}
        />
        <Select
          name="merchant_category"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          value={formData.merchant_category}
          onSelect={(val: any) =>
            setFormData({ ...formData, merchant_category: val })
          }
          options={merchantCategories}
          placeholder="Choose Business Category"
          label="Merchant Category"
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

        <PrimaryInput
          name="confirm_password"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Password"
          value={formData.confirm_password}
          onChange={(val: any) =>
            setFormData({ ...formData, confirm_password: val.target.value })
          }
        />
        <PrimaryButton type="submit" variant="green" size="sm">
          Register
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
