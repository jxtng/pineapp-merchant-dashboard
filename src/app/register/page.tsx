"use client";

import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import { useDataQueries } from "@/src/hooks/useDataQueries";
import { useRouter } from "next/navigation";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";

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
        className="flex-col flex gap-3 mb-4"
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
              : ""
          }
        />
        <PrimaryInput
          name="email"
          labelVariant="coloured"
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
        <PrimaryInput
          name="businessCategory"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          label="Business Category"
          placeholder="Choose Business Category"
          type="select"
          value={registerForm.values.businessCategory}
          onChange={registerForm.handleChange}
          onBlur={registerForm.handleBlur}
          options={merchantCategoryOptions}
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
                : ""
            }
          />
          <PasswordRequirements password={registerForm.values.password} />
        </div>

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
              : ""
          }
        />
        <PrimaryButton
          disabled={
            !registerForm.isValid ||
            registerForm.isSubmitting ||
            isMerchantCategoryListLoading
          }
          type="submit"
          variant="green"
          size="sm"
        >
          {registerMutation.isPending ? <Spinner /> : "Register"}
        </PrimaryButton>
      </form>

      <div className="mt-4 text-center mb-4">
        <span>Already have an account? </span>
        <button
          type="button"
          className="text-green-600 hover:underline"
          onClick={() => router.push("/sign-in/business")}
        >
          Login
        </button>
      </div>
    </AuthLayout>
  );
}
