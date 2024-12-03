import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";

const SignIn = () => {
  const { loginForm, loginMutation } = useAuth();

  return (
    <form
      onSubmit={loginForm.handleSubmit}
      className="flex-col flex gap-6 mb-6"
    >
      <PrimaryInput
        name="phone_number"
        labelVariant="coloured"
        variant="plain"
        size="lg"
        type="text"
        label="Phone Number"
        value={loginForm.values.phone_number}
        onChange={loginForm.handleChange}
        onBlur={loginForm.handleBlur}
        error={
          loginForm.touched.phone_number && !!loginForm.errors.phone_number
            ? loginForm.errors.phone_number
            : ""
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
        value={loginForm.values.password}
        onChange={loginForm.handleChange}
        onBlur={loginForm.handleBlur}
        error={
          loginForm.touched.password && !!loginForm.errors.password
            ? loginForm.errors.password
            : ""
        }
      />

      <Link href="/forgot-password" className="ml-auto hover:underline">
        Forgot Password
      </Link>

      <PrimaryButton
        disabled={
          !loginForm.values.password ||
          !loginForm.values.phone_number ||
          loginForm.isSubmitting
        }
        variant="green"
        size="sm"
        type="submit"
      >
        {loginMutation.isPending ? <Spinner /> : "Login"}
      </PrimaryButton>

      <p className="text-center mt-4">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="hover:underline font-semibold text-green"
        >
          Register Here
        </Link>
      </p>
    </form>
  );
};

export default SignIn;
