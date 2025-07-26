"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AnalyticsHistoryPage from "@/components/dashboard/generativeAI/AnalyticsHistoryPage";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function PredictionResultsPage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/analytics");

  useEffect(() => {
    if (!hasAccess) {
      router.push("/");
    }
  }, [hasAccess, router]);

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <AnalyticsHistoryPage />;
}
