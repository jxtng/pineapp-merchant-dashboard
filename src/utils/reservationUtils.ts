import {
  ReservationStatusCounts,
  Reservation,
} from "@/src/schemas/reservation";

// A utility to calculate reservation status counts from the reservation data
export const calculateReservationStatusCounts = (
  reservations: any[]
): ReservationStatusCounts => {
  if (!reservations || !Array.isArray(reservations)) {
    return {
      confirmed: 0,
      awaited: 0,
      cancelled: 0,
      failed: 0,
      total: 0,
    };
  }

  const counts = {
    confirmed: 0,
    awaited: 0,
    cancelled: 0,
    failed: 0,
    total: reservations.length,
  };

  // Count reservations by status
  reservations.forEach((reservation) => {
    const status = reservation.status?.toLowerCase() || "";

    if (status === "checked-in" || status === "checked-out") {
      counts.confirmed += 1;
    } else if (status === "pending") {
      counts.awaited += 1;
    } else if (status === "cancelled") {
      counts.cancelled += 1;
    } else {
      counts.failed += 1; // Any other status
    }
  });

  return counts;
};

// Format date to display in the table
export const formatReservationDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  } catch (error) {
    return "";
  }
};

// Format time to display in the table (24-hour format)
export const formatReservationTime = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch (error) {
    return "";
  }
};

// Format currency values
export const formatCurrency = (amount: number | undefined): string => {
  if (amount === undefined || amount === null) return "₦0.00";
  return `₦${amount.toFixed(2)}`;
};

// Aggregate reservations by month for the chart
export const aggregateReservationsByMonth = (reservations: Reservation[]) => {
  if (
    !reservations ||
    !Array.isArray(reservations) ||
    reservations.length === 0
  ) {
    // Return default data for the past 12 months if no data is available
    const defaultData = {
      monthly: {
        sales: Array(12).fill(0),
        revenue: Array(12).fill(0),
      },
    };
    return defaultData;
  }

  // Get current date to determine the last 12 months
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Initialize arrays for reservation counts and revenue for each month
  const monthlySales = Array(12).fill(0);
  const monthlyRevenue = Array(12).fill(0);

  // Process each reservation
  reservations.forEach((reservation) => {
    try {
      const startDate = new Date(reservation.start_time);
      const reservationMonth = startDate.getMonth();
      const reservationYear = startDate.getFullYear();

      // Only count reservations from the last 12 months
      const monthsAgo =
        (currentYear - reservationYear) * 12 +
        (currentMonth - reservationMonth);

      if (monthsAgo >= 0 && monthsAgo < 12) {
        // Calculate position in the array (most recent month is the last position)
        const positionInArray = 11 - monthsAgo;

        // Increment the count for this month
        monthlySales[positionInArray] += 1;

        // Add the reservation revenue if available
        if (reservation.total) {
          monthlyRevenue[positionInArray] += reservation.total;
        } else if (reservation.subtotal) {
          // Fall back to subtotal if total is not available
          monthlyRevenue[positionInArray] += reservation.subtotal;
        }
      }
    } catch (error) {
      console.error("Error processing reservation for chart data:", error);
    }
  });

  return {
    monthly: {
      sales: monthlySales,
      revenue: monthlyRevenue.map((num) => num / 1000), // Convert to thousands for better display
    },
  };
};
