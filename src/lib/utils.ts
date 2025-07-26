import Cookies from "js-cookie";
import { DefaultToastOptions, ToastType, toast } from "react-hot-toast";
import { FormatedUpdateStaffPayload, StaffUserPayloadData } from "../api/types";
import { twMerge } from "tailwind-merge";

interface ToastOptions extends DefaultToastOptions {
  type?: ToastType;
}

export function classNames(...classes: any) {
  return twMerge(classes.filter(Boolean).join(" "));
}

export { classNames as cn };

export const addCommasToNumber = (number: number) => {
  if (!number && number !== 0) return;
  if (number === 0) return 0;
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const getToken = () => {
  return Cookies.get("token");
};

export const notify = (message: string, options?: ToastOptions): string => {
  options = options || {};
  options.type = options.type || "custom";
  options.position = "top-center";

  switch (options.type) {
    case "success":
      return toast.success(message, options);
    case "error":
      return toast.error(message, options);
    case "loading":
      return toast.loading(message, options);
    default:
      return toast.custom(message, options);
  }
};

export function formatTo12Hour(time24: string) {
  const [hour, minute] = time24.split(":");
  const hourNum = parseInt(hour, 10);
  const period = hourNum >= 12 ? "PM" : "AM";
  const hour12 = hourNum % 12 || 12; // Convert hour to 12-hour format and handle midnight (0) case
  return `${hour12}:${minute} ${period}`;
}

export const triggerFileInput = (id: string) => {
  const fileInput = document.getElementById(id);
  if (fileInput) {
    fileInput.click();
  } else {
    console.error(`Element with ID '${id}' not found.`);
  }
};

export const convertImageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export function findDifferences(changed: any, initial: any) {
  const differences: any = {};

  for (const key in changed) {
    if (changed.hasOwnProperty(key) && initial.hasOwnProperty(key)) {
      if (changed[key] !== initial[key]) {
        differences[key] = changed[key];
      }
    }
  }

  return differences;
}

export function formatData(data: Record<string, any>) {
  const formattedData: FormatedUpdateStaffPayload = {};

  if (data.salary) formattedData.salary = Number(data.salary);
  if (data.role) formattedData.role = data.role.toUpperCase();
  if (data.details) formattedData.details = data.details;
  if (data.shifts) formattedData.shifts = data.shifts;

  const userFields: StaffUserPayloadData = {};

  if (data.name) userFields.name = data.name;
  if (data.address) userFields.address = data.address;
  if (data.phone_number) userFields.phone_number = data.phone_number;
  if (data.image) userFields.image = data.image;
  if (data.email) userFields.email = data.email;
  if (data.image) userFields.image = data.image;

  if (Object.keys(userFields).length > 0) {
    formattedData.user = userFields;
  }

  return formattedData;
}
export function isPaymentMonthGreater(row: any) {
  if (!row.payments || !row.payments?.month) {
    return false;
  }

  const paymentsDate = new Date(row.payments.month);
  const currentMonth = new Date().getMonth(); // Get the current month (0-11)
  const paymentsMonth = paymentsDate.getMonth(); // Get the month of payments (0-11)

  return paymentsMonth >= currentMonth;
}

const options: Intl.DateTimeFormatOptions = {
  weekday: "long", // Full day of the week (e.g., "Wednesday")
  year: "numeric", // Full numeric year (e.g., "2024")
  month: "numeric", // Numeric month (e.g., "8" for August)
  day: "numeric", // Day of the month (e.g., "28")
  hour: "numeric", // Hour in 12-hour format
  minute: "2-digit", // Minutes with two digits
  hour12: true, // Display time in 12-hour format
};

export const formattedDate = new Date().toLocaleString("en-US", options);

export const formatTimestamp = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleString("en-US", options);
};

export const formatIsoDate = (isoDateString: string): string => {
  const date = new Date(isoDateString);
  return date.toLocaleString("en-US", options);
};

export function generateTimeSlots(openTime?: string, closeTime?: string) {
  // Return default time slots if open or close time is not provided
  if (!openTime || !closeTime) {
    return [
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
    ];
  }
  const parseTime = (timeStr: string) => {
    // First try to parse 24-hour format (HH:mm)
    const match24h = timeStr.match(/^(\d{1,2}):(\d{2})$/);
    if (match24h) {
      const hours = parseInt(match24h[1], 10);
      const minutes = parseInt(match24h[2], 10);
      return { hours, minutes };
    }

    // Then try 12-hour format (e.g., "6AM" or "11PM")
    const match12h = timeStr.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
    if (match12h) {
      let hours = parseInt(match12h[1], 10);
      const minutes = match12h[2] ? parseInt(match12h[2], 10) : 0;
      const modifier = match12h[3].toUpperCase();

      // Convert to 24-hour format
      if (modifier === "PM" && hours < 12) {
        hours += 12;
      } else if (modifier === "AM" && hours === 12) {
        hours = 0;
      }

      return { hours, minutes };
    }

    throw new Error(`Invalid time format: ${timeStr}`);
  };

  const formatTime = (hours: number) => {
    return hours < 10 ? `0${hours}:00` : `${hours}:00`;
  };

  try {
    const open = parseTime(openTime);
    const close = parseTime(closeTime);

    const timeSlots = [];

    // Handle cases where close time might be earlier than open time (overnight operations)
    let endHour = close.hours;
    if (endHour <= open.hours) {
      endHour += 24; // Add 24 hours to represent next day
    }

    for (let hour = open.hours; hour < endHour; hour++) {
      // Handle hours that wrap past 24
      const normalizedHour = hour % 24;
      timeSlots.push(formatTime(normalizedHour));
    }

    return timeSlots;
  } catch (error) {
    console.error("Error generating time slots:", error);
    return []; // Return empty array instead of default slots on error
  }
}

export const transformReservationToEvent = (reservation: any) => {
  const startTime = new Date(reservation.start_time);
  const endTime = new Date(reservation.end_time);

  const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);

  const formattedTime = startTime.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return {
    name:
      reservation.third_party_contact?.name ||
      reservation.customer_details?.full_name,
    location: reservation.reservable?.name,
    time: formattedTime,
    duration: duration,
    people: reservation.expected_number_of_guests,
    status: reservation.status || "pending",
    id: reservation._id,
  };
};

export function convertTo24Hour(timeStr: string) {
  // Check if the time is already in 24-hour format
  const match24h = timeStr.match(/^(\d{1,2}):(\d{2})$/);
  if (match24h) {
    const hours = parseInt(match24h[1], 10);
    return `${hours.toString().padStart(2, "0")}:${match24h[2]}`;
  }

  // Handle 12-hour format
  const [time, modifier] = timeStr.split(/(?=[AP]M)/);
  if (!modifier) {
    throw new Error(
      `Invalid time format: ${timeStr}. Expected 12-hour format with AM/PM or 24-hour format.`,
    );
  }

  let [hours, minutes] = time.trim().split(":");
  let hoursNum = parseInt(hours, 10);

  if (hoursNum === 12) {
    hoursNum = modifier.toUpperCase() === "PM" ? 12 : 0;
  } else if (modifier.toUpperCase() === "PM") {
    hoursNum = hoursNum + 12;
  }

  return `${hoursNum.toString().padStart(2, "0")}:${minutes?.trim() || "00"}`;
}

export function formatCurrency(amount: number | undefined): string {
  if (amount === undefined || amount === null) return "₦0";
  return `₦${amount.toLocaleString()}`;
}

/**
 * Calculates the service charge based on the transaction amount and delivery type
 * @param amount - The transaction amount in Naira (₦)
 * @param isThirdParty - Whether the service involves third-party delivery
 * @returns The calculated service charge amount
 *
 * Service charge tiers:
 * - Below ₦500: No charge
 * - ₦500 to ₦9,999: 2%
 * - ₦10,000 to ₦49,999: 1.5%
 * - ₦50,000 and above: 1% (capped at ₦500)
 *
 * Additional ₦150 fee for third-party delivery
 */
export const calculateServiceCharge = (
  amount: number,
  isThirdParty: boolean = false,
): number => {
  let serviceCharge = 0;

  // Base service charge calculation
  if (amount < 500) {
    serviceCharge = 0;
  } else if (amount >= 500 && amount < 10000) {
    serviceCharge = amount * 0.02; // 2%
  } else if (amount >= 10000 && amount < 50000) {
    serviceCharge = amount * 0.015; // 1.5%
  } else {
    serviceCharge = Math.min(amount * 0.01, 500); // 1% capped at ₦500
  }

  // Add third-party delivery fee if applicable
  if (isThirdParty) {
    serviceCharge += 150;
  }

  return serviceCharge;
};

export const stringToProperty = (string: string) => {
  return string.trim().replace(/\s+/g, "_").toLowerCase();
};

export const propertyToString = (string: string) => {
  return string
    .trim()
    .split("_")
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const _statusClassNames = {
  success:
    "border-transparent bg-primary text-white [a&]:hover:bg-primary/90 focus-visible:ring-primary/20 dark:focus-visible:ring-primary/40 dark:bg-primary/60",
  primary:
    "border-transparent bg-green-500 text-white [a&]:hover:bg-green-500/90 focus-visible:ring-green-500/20 dark:focus-visible:ring-green-500/40 dark:bg-green-500/60",
  warning:
    "border-transparent bg-yellow-500 text-white [a&]:hover:bg-yellow-500/90 focus-visible:ring-yellow-500/20     dark:focus-visible:ring-yellow-500/40 dark:bg-yellow-500/60",
  destructive:
    "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
  "success-outline":
    "border-transparent bg-primary text-white [a&]:hover:bg-primary/90 focus-visible:ring-primary/20 dark:focus-visible:ring-primary/40 dark:bg-primary/60",
  "primary-outline":
    "border-transparent bg-green-500 text-white [a&]:hover:bg-green-500/90 focus-visible:ring-green-500/20 dark:focus-visible:ring-green-500/40 dark:bg-green-500/60",
  "warning-outline":
    "border-transparent bg-yellow-500 text-white [a&]:hover:bg-yellow-500/90 focus-visible:ring-yellow-500/20     dark:focus-visible:ring-yellow-500/40 dark:bg-yellow-500/60",
  "destructive-outline":
    "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
};

const statusAliases = [
  ["pending", "warning"],
  ["in-progress", "warning"],
  ["completed", "success"],
  ["failed", "destructive"],
  ["pending-outline", "warning-outline"],
  ["in-progress-outline", "warning-outline"],
  ["completed-outline", "success-outline"],
  ["failed-outline", "destructive-outline"],
] as const;

export const statusClassNames = { ..._statusClassNames } as Record<
  keyof typeof _statusClassNames | (typeof statusAliases)[number][0],
  string
>;

statusAliases.forEach((alias) => {
  statusClassNames[alias[0]] = _statusClassNames[alias[1]];
});
