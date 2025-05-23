"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function PayeHistoryPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/paye");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">PAYE History</h2>
      {/* Add PAYE history table and filters */}
    </div>
  );
}
