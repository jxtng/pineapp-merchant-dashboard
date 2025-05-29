import { usePermissions } from "@/src/hooks/dashboardQueries/usePermissions";

interface AdminPermissions {
  dashboard: boolean;
  inventory: boolean;
  invoices: boolean;
  wallet: boolean;
  products: boolean;
  pos: boolean;
  reservation: boolean;
  staff: boolean;
  reports: boolean;
  settings: boolean;
}

export const usePermissionRedirect = () => {
  const { currentUserPermissions, isLoadingCurrentUser } = usePermissions();
  const permissions = (currentUserPermissions || {}) as AdminPermissions;

  const pathPermissionMap: Record<string, keyof AdminPermissions> = {
    "/dashboard": "dashboard",
    "/inventory": "inventory",
    "/invoices": "invoices",
    "/wallet": "wallet",
    "/products": "products",
    "/pos": "pos",
    "/reservation": "reservation",
    "/staff": "staff",
    "/reports": "reports",
    "/analytics": "reports", // Analytics tied to reports
    "/settings": "settings",
    "/notifications": "dashboard", // Notifications tied to dashboard access
    "/e-invoice": "invoices", // E-invoice tied to invoice permissions
    "/generate-analytics": "reports", // Analytics tied to reports
    "/order": "pos", // Orders tied to POS
    "/service-requests": "products", // Service requests tied to products
    "/service-categories": "products", // Service categories tied to products
    "/customer-service-request": "products", // Customer service request tied to products
    "/wallet-and-payment": "wallet", // Wallet and payment tied to wallet
  };
  const matchPath = (path: string) => {
    // Normalize by removing trailing slash and converting to lowercase
    let normalizedPath = path.replace(/\/$/, "").toLowerCase();

    // Handle /dashboard and /dashboard/ paths specifically
    if (normalizedPath === "/dashboard" || normalizedPath === "/dashboard/") {
      return "/dashboard";
    }

    // For other paths that start with /dashboard, remove the prefix
    // Example: /dashboard/staff becomes /staff for permission checking
    if (normalizedPath.startsWith("/dashboard/")) {
      normalizedPath = normalizedPath.replace("/dashboard", "");
    }

    // Then find the matching permission path
    return (
      Object.keys(pathPermissionMap)
        .filter((basePath) => normalizedPath.startsWith(basePath.toLowerCase()))
        .sort((a, b) => b.length - a.length)[0] || null
    );
  };

  const hasPermission = (path: string): boolean => {
    const matchedPath = matchPath(path);
    if (!matchedPath) return false;
    const requiredPermission = pathPermissionMap[matchedPath];
    return Boolean(permissions[requiredPermission]);
  };
  const findFirstAvailablePath = (): string | null => {
    const availablePath = Object.keys(pathPermissionMap).find((path) =>
      hasPermission(path)
    );
    if (!availablePath) return null;

    // If the path is already /dashboard, return it as is
    if (availablePath === "/dashboard") {
      return availablePath;
    }

    // Otherwise, prepend /dashboard to the path
    return `/dashboard${availablePath}`;
  };

  return {
    hasPermission,
    findFirstAvailablePath,
    permissions,
    isLoadingCurrentUser,
  };
};
