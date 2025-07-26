"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import NotPermittedPage from "@/components/NotPermittedPage";
import WalletContent from "@/components/wallet/walletContent";

export default function WalletAndPaymentPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <WalletContent />;
}
