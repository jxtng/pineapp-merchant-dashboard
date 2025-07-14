"use client";
import AuthLayout from "@/src/components/layouts/authLayout";
import SignIn from "../SignIn";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAtomValue } from "jotai";
import { authAtom } from "@/src/store/authAtoms";

export default function Page() {
  const router = useRouter();
  const params = useParams<{ slug: string[] }>();
  const auth: any = useAtomValue(authAtom);

  const slug = params.slug;
  type AllowedRoles = "admin" | "merchant";

  const isValidRole = (role: string): role is AllowedRoles =>
    ["admin", "merchant"].includes(role);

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
      params={params}
    >
      <SignIn />
    </AuthLayout>
  );
}
