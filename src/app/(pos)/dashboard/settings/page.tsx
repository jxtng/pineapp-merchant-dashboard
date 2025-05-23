"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import SettingsContent from "@/src/components/dashboard/settings/settingsContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function SettingsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/settings");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <SettingsContent />;
}
