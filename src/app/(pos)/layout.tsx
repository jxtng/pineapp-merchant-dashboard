"use client";

import { ReactNode } from "react";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { usePathname } from "next/navigation";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function PosLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { hasPermission } = usePermissionRedirect();

  // Check if user has permission for current path
  if (!hasPermission(pathname)) {
    return <NotPermittedPage />;
  }

  return <>{children}</>;
}
