"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import NewOrder from "@/components/dashboard/order/newOrder";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function NewOrderPage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/order");

  useEffect(() => {
    if (!hasAccess) {
      router.push("/");
    }
  }, [hasAccess, router]);

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <NewOrder />;
}
