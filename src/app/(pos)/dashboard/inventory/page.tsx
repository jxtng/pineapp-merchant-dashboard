"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import Inventory from "@/features/inventories/components/InventoryPage";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function InventoryPage() {
  const router = useRouter();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/inventory");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <Inventory />;
}
