"use client";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";

export default function MerchantLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  const notificationShown = useRef(false);

  useEffect(() => {
    if (
      !auth ||
      !auth?.isAuthenticated ||
      auth?.staff_role?.toLowerCase() !== "staff"
    ) {
      router.push("/sign-in");
      if (!notificationShown.current) {
        notify("Unauthorized", {
          type: "error",
        });
        notificationShown.current = true;
      }
    }
  }, [auth, router]);

  if (
    !auth ||
    !auth?.isAuthenticated ||
    auth?.staff_role?.toLowerCase() !== "staff"
  ) {
    return null;
  }

  return <article>{children}</article>;
}
