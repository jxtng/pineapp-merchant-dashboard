"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";

const NewPasswordPage = () => {
  const { resetForm, resetMutation } = useAuth();
  return (
    <AuthLayout title="Forgot Password?" role="admin">
      <form
        onSubmit={resetForm.handleSubmit}
        className="flex-col flex gap-3 mb-6 text-white"
      >
        <div>
          <PrimaryInput
            name="password"
            labelVariant="white"
            variant="plain"
            size="lg"
            type="password"
            label="New Password"
            value={resetForm.values.password}
            onChange={resetForm.handleChange}
            onBlur={resetForm.handleBlur}
            error={
              resetForm.touched.password && !!resetForm.errors.password
                ? resetForm.errors.password
                : ""
            }
          />
          <PasswordRequirements password={resetForm.values.password} />
        </div>

        <PrimaryInput
          name="confirmPassword"
          labelVariant="white"
          variant="plain"
          size="lg"
          type="password"
          label="Confirm Password"
          value={resetForm.values.confirmPassword}
          onChange={resetForm.handleChange}
          onBlur={resetForm.handleBlur}
          error={
            resetForm.touched.confirmPassword &&
            !!resetForm.errors.confirmPassword
              ? resetForm.errors.confirmPassword
              : ""
          }
        />
        <PrimaryButton
          disabled={
            !resetForm.values.password ||
            !resetForm.values.confirmPassword ||
            resetForm.isSubmitting
          }
          variant="orange"
          size="sm"
          type="submit"
        >
          {resetMutation.isPending ? <Spinner /> : "Submit"}
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
};

export default NewPasswordPage;
