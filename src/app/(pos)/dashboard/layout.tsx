"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter, usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";
import { authAtom } from "@/src/store/authAtoms";
import { useAtomValue } from "jotai";
import toast from "react-hot-toast";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import DashBoardLayout from "@/src/components/layouts/DashBoardLayout";
import { notify } from "@/src/utils/function";

export default function UnifiedDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const auth: any = useAtomValue(authAtom);
  const { hasPermission, findFirstAvailablePath } = usePermissionRedirect();
  const notificationShown = useRef(false);

  useEffect(() => {
    if (!auth || !auth?.isAuthenticated) {
      router.push("/sign-in");
      if (!notificationShown.current) {
        notify("Unauthorized", {
          type: "error",
        });
        notificationShown.current = true;
      }
    }

    // Only redirect if on dashboard page and no permission
    if (!hasPermission(pathname)) {
      const availablePath = findFirstAvailablePath();
      if (availablePath && availablePath !== pathname) {
        router.push(availablePath);
        toast("Redirected to an accessible page");
      }
    }
  }, [pathname, auth, router, hasPermission, findFirstAvailablePath]);

  if (!auth || !auth?.isAuthenticated) {
    return null;
  } // If user doesn't have permission for current page
  if (!hasPermission(pathname)) {
    return <NotPermittedPage useDashboardLayout={true} />;
  }

  return <DashBoardLayout>{children}</DashBoardLayout>;
}
