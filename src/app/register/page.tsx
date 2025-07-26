"use client";

import { PrimaryInput } from "@/components/inputs/input";
import AuthLayout from "@/components/layouts/authLayout";
import useAuth from "@/hooks/auth/useAuth";
import { useDataQueries } from "@/hooks/useDataQueries";
import { useRouter } from "next/navigation";
import { PasswordRequirements } from "@/components/inputs/PasswordRequirements";
import PhoneNumberInput from "@/components/inputs/PhoneNumberInput";
import Link from "next/link";
import Select from "@/components/select/select";
import { Button } from "@/components/ui/button";

export default function Register() {
  const { registerForm, registerMutation } = useAuth();
  const { merchantCategoryList, isMerchantCategoryListLoading } =
    useDataQueries();
  const router = useRouter();

  const merchantCategoryOptions =
    merchantCategoryList?.categories?.map((category: any) => ({
      label: category.name,
      value: category._id,
    })) || [];

  return (
    <AuthLayout>
      <form
        onSubmit={registerForm.handleSubmit}
        className="mb-4 flex flex-col gap-3"
      >
        <PhoneNumberInput
          label="Phone Number"
          onBlur={registerForm.handleBlur}
          onChange={(val) => registerForm.setFieldValue("phone_number", val)}
          placeholder="9012345678"
          error={
            registerForm.touched.phone_number &&
            !!registerForm.errors.phone_number
              ? registerForm.errors.phone_number
              : ""
          }
        />
        <PrimaryInput
          name="email"
          variant="plain"
          size="lg"
          label="Email"
          type="email"
          placeholder="example@gmail.com"
          value={registerForm.values.email}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          required={true}
          error={
            registerForm.touched.email && !!registerForm.errors.email
              ? registerForm.errors.email
              : ""
          }
        />
        <Select
          name="businessCategory"
          label="Business Category"
          placeholder="Choose Business Category"
          options={merchantCategoryOptions}
          onSelect={(option) =>
            registerForm.setFieldValue("businessCategory", option.value)
          }
          value={registerForm.values.businessCategory}
          disabled={isMerchantCategoryListLoading}
          required={true}
          error={
            registerForm.touched.businessCategory &&
            !!registerForm.errors.businessCategory
              ? registerForm.errors.businessCategory
              : ""
          }
        />

        <div>
          <PrimaryInput
            name="password"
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
                : ""
            }
          />
          <PasswordRequirements password={registerForm.values.password} />
        </div>

        <PrimaryInput
          name="confirmPassword"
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
              : ""
          }
        />
        <Button
          disabled={!registerForm.isValid || isMerchantCategoryListLoading}
          isLoading={registerForm.isSubmitting || registerMutation.isPending}
          type="submit"
        >
          Register
        </Button>
      </form>

      <div className="mt-4 mb-4 text-center">
        <span>Already have an account? </span>
        <Link href="/sign-in/business">Login</Link>
      </div>
    </AuthLayout>
  );
}
