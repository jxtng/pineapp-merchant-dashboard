"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import StockManager from "@/src/components/dashboard/stockManager";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

export default function InventoryPage() {
  const router = useRouter();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/inventory");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <CustomSpinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StockManager />;
}
