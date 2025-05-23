"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function PurchaseTaxHistoryPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/purchase-tax");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Purchase Tax History</h2>
      {/* Add purchase tax history table and filters */}
    </div>
  );
}
