"use client";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

export default function MerchantLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  if (
    !auth ||
    !auth?.isAuthenticated ||
    auth?.staff_role?.toLowerCase() !== "staff"
  ) {
    router.push("/sign-in");
    notify("Unauthorized", {
      type: "error",
    });
    return null;
  }

  return <article>{children}</article>;
}
