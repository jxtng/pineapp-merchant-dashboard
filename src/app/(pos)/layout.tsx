"use client";

import { ReactNode } from "react";
import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { usePathname } from "next/navigation";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function PosLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  // Check if user has permission for current path
  // if (!hasPermission(pathname)) {
  //   return <NotPermittedPage />;
  // }

  return <>{children}</>;
}
