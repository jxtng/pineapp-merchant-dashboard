"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import EInvoice from "@/src/components/EInvoice/eInvoice";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function EInvoicePage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/invoices");

  useEffect(() => {
    if (!hasAccess) {
      router.push("/");
    }
  }, [hasAccess, router]);

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <EInvoice />;
}
