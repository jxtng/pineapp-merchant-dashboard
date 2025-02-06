"use client";
import DashBoardLayout from "@/src/components/layouts/DashBoardLayout";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";

export default function SuperAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const auth: any = useAtomValue(authAtom);
  if (
    !auth ||
    !auth?.isAuthenticated ||
    auth?.type?.toLowerCase() !== "super"
  ) {
    router.push("/sign-in/super-admin");
    notify("You have to be a supper admin to access this page", {
      type: "error",
    });
    return null; // Return null if not authenticated
  }
  return (
    <main>
      <DashBoardLayout>{children}</DashBoardLayout>
    </main>
  );
}
