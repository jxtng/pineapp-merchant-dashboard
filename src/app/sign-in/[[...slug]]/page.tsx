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
      if (!auth?.isOnboardingCompleted) {
        router.push("/welcome");
      } else {
        router.push("/");
      }
    }
  }, [auth, router]);

  return (
    <AuthLayout
      title="Log into your account"
      subTitle="Kindly enter your credentials below to continue"
      role={role}
      params={params}
    >
      <SignIn />
    </AuthLayout>
  );
}
