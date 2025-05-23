"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import StockManager from "@/src/components/dashboard/stockManager";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function InventoryPage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/inventory");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StockManager />;
}
