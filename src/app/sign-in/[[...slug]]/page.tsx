"use client";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import AuthLayout from "@/src/components/layouts/authLayout";
import Spinner from "@/src/components/spinner";
import useAuth from "@/src/hooks/auth/useAuth";
import Link from "next/link";
import SignIn from "../SignIn";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";

export default function Page({ params }: { params: { slug: string } }) {
  const { loginForm, loginMutation } = useAuth();
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);

  const slug = params.slug;
  type AllowedRoles = "super" | "admin" | "merchant";

  const isValidRole = (role: string): role is AllowedRoles =>
    ["super", "admin", "merchant"].includes(role);

  const role = isValidRole(slug?.[0]) ? slug[0] : "merchant";

  useEffect(() => {
    if (auth?.isAuthenticated) {
      const role = auth?.type?.toLowerCase();

      if (role === "super") {
        router.push("/home");
      } else if (role === "admin") {
        router.push("/admin");
      } else if (role === "merchant") {
        router.push("/merchant");
      }
    }
  }, [auth, router]);

  return (
    <AuthLayout
      title="Log into your account"
      subTitle="Kindly enter your credentials below to continue"
      role={role}
      params={params}
      showClock={role === "admin"}
    >
      {role === "admin" ? (
        <form
          onSubmit={loginForm.handleSubmit}
          className="flex-col flex gap-3 mb-6"
        >
          <PrimaryInput
            name="phone_number"
            labelVariant="white"
            variant="white"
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
            labelVariant="white"
            variant="white"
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
          <div className="flex justify-end">
            <Link href="/forgot-password/admin">Forgot Password</Link>
          </div>
          <PrimaryButton
            disabled={
              !loginForm.values.password ||
              !loginForm.values.phone_number ||
              loginForm.isSubmitting
            }
            variant="orange"
            size="sm"
            type="submit"
          >
            {loginMutation.isPending ? <Spinner /> : "Login"}
          </PrimaryButton>
        </form>
      ) : (
        <SignIn />
      )}
    </AuthLayout>
  );
}
