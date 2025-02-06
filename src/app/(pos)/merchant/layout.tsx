"use client";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
declare global {
  interface Window {
    MonnifySDK: {
      initialize: (config: any) => void;
    };
  }
}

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
    auth?.type?.toLowerCase() !== "merchant"
  ) {
    router.push("/sign-in/business");
    notify("You have to be a merchant to access this page", {
      type: "error",
    });
    return null;
  }

  return <article>{children}</article>;
}
