'use client';

import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import AuthLayout from '@/src/components/layouts/authLayout';
import Spinner from '@/src/components/spinner';
import useAuth from '@/src/hooks/auth/useAuth';

export default function Register() {
  const { registerForm, registerMutation } = useAuth();

  return (
    <AuthLayout>
      <form
        onSubmit={registerForm.handleSubmit}
        className="flex-col flex gap-3 mb-6"
      >
        <PrimaryInput
          name="phone_number"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          label="Phone Number"
          type="string"
          maxLength="11"
          placeholder="9012345678"
          value={registerForm.values.phone_number}
          min={9}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          flag
          required={true}
          error={
            registerForm.touched.phone_number &&
            !!registerForm.errors.phone_number
              ? registerForm.errors.phone_number
              : ''
          }
        />
        <PrimaryInput
          name="email"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          label="Email"
          type="email"
          // maxLength="11"
          placeholder="example@mailcom"
          value={registerForm.values.email}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          required={true}
          error={
            registerForm.touched.email && !!registerForm.errors.email
              ? registerForm.errors.email
              : ''
          }
        />

        <PrimaryInput
          name="password"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Password"
          value={registerForm.values.password}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          error={
            registerForm.touched.password && !!registerForm.errors.password
              ? registerForm.errors.password
              : ''
          }
        />

        <PrimaryInput
          name="confirmPassword"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="password"
          label="Confirm Password"
          value={registerForm.values.confirmPassword}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          error={
            registerForm.touched.confirmPassword &&
            !!registerForm.errors.confirmPassword
              ? registerForm.errors.confirmPassword
              : ''
          }
        />
        <PrimaryButton
          disabled={!registerForm.isValid || registerForm.isSubmitting}
          type="submit"
          variant="green"
          onClick={() => console.log('yes')}
          size="sm"
        >
          {registerMutation.isPending ? <Spinner /> : 'Register'}
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
