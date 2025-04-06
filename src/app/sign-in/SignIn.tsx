import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";
import { useState } from "react";

const SignIn = () => {
  const { loginForm, loginMutation } = useAuth();
  const [loginMethod, setLoginMethod] = useState("phone");

  const switchLoginMethod = () => {
    loginForm.setValues({
      ...loginForm.values,
      email: "",
      phone_number: "",
      password: loginForm.values.password,
    });
    setLoginMethod(loginMethod === "phone" ? "email" : "phone");
  };

  return (
    <form
      onSubmit={loginForm.handleSubmit}
      className="flex-col flex gap-6 mb-6"
    >
      {loginMethod === "phone" ? (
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
      ) : (
        <PrimaryInput
          name="email"
          labelVariant="coloured"
          variant="plain"
          size="lg"
          type="email"
          label="Email"
          value={loginForm.values.email}
          onChange={loginForm.handleChange}
          onBlur={loginForm.handleBlur}
          error={
            loginForm.touched.email && !!loginForm.errors.email
              ? loginForm.errors.email
              : ""
          }
        />
      )}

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

      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={switchLoginMethod}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Use {loginMethod === "phone" ? "email" : "phone number"} instead
        </button>
        <Link href="/forgot-password" className="hover:underline">
          Forgot Password
        </Link>
      </div>

      <PrimaryButton
        disabled={
          !loginForm.values.password ||
          (loginMethod === "phone"
            ? !loginForm.values.phone_number
            : !loginForm.values.email) ||
          loginMutation.isPending ||
          Object.keys(loginForm.errors).length > 0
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
