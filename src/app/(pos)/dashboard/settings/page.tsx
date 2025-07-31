"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import SettingsContent from "@/components/dashboard/settings/settingsContent";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function SettingsPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/settings");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <SettingsContent />;
}
