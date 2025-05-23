"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import WalletContent from "@/src/components/wallet/walletContent";

export default function WalletAndPaymentPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <WalletContent />;
}
