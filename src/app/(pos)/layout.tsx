"use client";

import { ReactNode } from "react";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { usePathname } from "next/navigation";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

export default function PosLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <CustomSpinner size="lg" />;
  }

  // Check if user has permission for current path
  // if (!hasPermission(pathname)) {
  //   return <NotPermittedPage />;
  // }

  return <>{children}</>;
}
