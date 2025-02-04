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

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  // if (
  //   !auth ||
  //   !auth?.isAuthenticated
  //   // auth?.staff_role?.toLowerCase() !== 'admin'
  // ) {
  //   router.push('/sign-in/admin');
  //   notify('you have to be an admin to access this page', {
  //     type: 'error',
  //   });
  //   return null;
  // }
  return <article>{children}</article>;
}
