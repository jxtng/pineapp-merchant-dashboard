"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Inventory from "@/features/inventories/components/Inventory";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function InventoryPage() {
  const router = useRouter();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/inventory");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <Spinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <Inventory />;
}
