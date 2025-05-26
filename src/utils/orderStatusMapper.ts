// Order status mapping utility
// This maps backend statuses to user-friendly display statuses

export type BackendStatus =
  | "OPEN"
  | "PENDING"
  | "PREPARING"
  | "READY"
  | "COMPLETED"
  | "CANCELED"
  | "CANCELLED"
  | "CLOSED";

export type DisplayStatus =
  | "NEW"
  | "PREPARING"
  | "READY"
  | "COMPLETED"
  | "CANCELLED";

/**
 * Maps backend order status to user-friendly display status
 */
export const mapToDisplayStatus = (backendStatus?: string): DisplayStatus => {
  if (!backendStatus) return "NEW";

  const status = backendStatus.toUpperCase() as BackendStatus;

  switch (status) {
    case "OPEN":
    case "PENDING":
      return "NEW";
    case "PREPARING":
      return "PREPARING";
    case "READY":
      return "READY";
    case "COMPLETED":
      return "COMPLETED";
    case "CANCELED":
    case "CANCELLED":
    case "CLOSED":
      return "CANCELLED";
    default:
      return "NEW";
  }
};

/**
 * Maps display status back to backend status for API calls
 * Uses the most appropriate backend status for each display status
 */
export const mapToBackendStatus = (
  displayStatus: DisplayStatus
): BackendStatus => {
  switch (displayStatus) {
    case "NEW":
      return "OPEN"; // Use OPEN as the default for new orders
    case "PREPARING":
      return "PREPARING";
    case "READY":
      return "READY";
    case "COMPLETED":
      return "COMPLETED";
    case "CANCELLED":
      return "CANCELED"; // Use CANCELED as the standard backend status
    default:
      return "OPEN";
  }
};

/**
 * Gets the appropriate CSS classes for status styling
 */
export const getDisplayStatusColor = (displayStatus: DisplayStatus): string => {
  switch (displayStatus) {
    case "NEW":
      return "bg-purple-100 text-purple-800";
    case "PREPARING":
      return "bg-indigo-100 text-indigo-800";
    case "READY":
      return "bg-[#95F699] text-green-800";
    case "COMPLETED":
      return "bg-[#B2E8FF] text-blue-800";
    case "CANCELLED":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

/**
 * Get all available display statuses for filtering
 */
export const getDisplayStatuses = (): DisplayStatus[] => {
  return ["NEW", "PREPARING", "READY", "COMPLETED", "CANCELLED"];
};

/**
 * Get display status with proper capitalization for UI
 */
export const getDisplayStatusLabel = (displayStatus: DisplayStatus): string => {
  switch (displayStatus) {
    case "NEW":
      return "New";
    case "PREPARING":
      return "Preparing";
    case "READY":
      return "Ready";
    case "COMPLETED":
      return "Completed";
    case "CANCELLED":
      return "Cancelled";
    default:
      return "New";
  }
};
