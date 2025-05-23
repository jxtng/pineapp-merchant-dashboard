"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import TaskDetails from "@/src/components/dashboard/staff/taskDetails";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function TaskDetailsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff/tasks");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <TaskDetails />;
}
