'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Select from '@/src/components/select/select';
import { merchantCategories } from '@/src/utils/mockdata';
import { useState } from 'react';

export default function Test() {
  const [formData, setFormData] = useState({
    merchant_category: '',
    phone_number: '',
    password: '',
    confirm_password: '',
  });
  return (
    <AuthLayout>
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
        <PrimaryButton variant="green" size="sm">
          Register
        </PrimaryButton>
      </main>
    </AuthLayout>
  );
}
