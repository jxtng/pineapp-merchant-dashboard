"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function VatHistoryPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/vat");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">VAT History</h2>
      {/* Add VAT history table and filters */}
    </div>
  );
}
