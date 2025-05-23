"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import GenerateAnalytics from "@/src/components/dashboard/generativeAI/generateAnalytics";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function GenerateAnalyticsPage() {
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

  return <GenerateAnalytics />;
}
