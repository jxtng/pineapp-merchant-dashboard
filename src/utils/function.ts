import Cookies from 'js-cookie';
import { DefaultToastOptions, ToastType, toast } from 'react-hot-toast';
import { FormatedUpdateStaffPayload, StaffUserPayloadData } from '../api/types';

interface ToastOptions extends DefaultToastOptions {
  type?: ToastType;
}

export function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ');
}

export const addCommasToNumber = (number: number) => {
  if (!number && number !== 0) return;
  if (number === 0) return 0;
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const getToken = () => {
  return Cookies.get('token');
};

export const notify = (message: string, options?: ToastOptions): string => {
  options = options || {};
  options.type = options.type || 'custom';
  options.position = 'top-right';

  switch (options.type) {
    case 'success':
      return toast.success(message, options);
    case 'error':
      return toast.error(message, options);
    case 'loading':
      return toast.loading(message, options);
    default:
      return toast.custom(message, options);
  }
};

export function formatTo12Hour(time24: string) {
  const [hour, minute] = time24.split(':');
  const hourNum = parseInt(hour, 10);
  const period = hourNum >= 12 ? 'PM' : 'AM';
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
  weekday: 'long', // Full day of the week (e.g., "Wednesday")
  year: 'numeric', // Full numeric year (e.g., "2024")
  month: 'numeric', // Numeric month (e.g., "8" for August)
  day: 'numeric', // Day of the month (e.g., "28")
  hour: 'numeric', // Hour in 12-hour format
  minute: '2-digit', // Minutes with two digits
  hour12: true, // Display time in 12-hour format
};

export const formattedDate = new Date().toLocaleString('en-US', options);

export const formatTimestamp = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', options);
};

export const formatIsoDate = (isoDateString: string): string => {
  const date = new Date(isoDateString);
  return date.toLocaleString('en-US', options);
};

export function generateTimeSlots(openTime: string, closeTime: string) {
  const parseTime = (timeStr: string) => {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);

    if (modifier.toLowerCase() === 'pm' && hours < 12) {
      hours += 12;
    } else if (modifier.toLowerCase() === 'am' && hours === 12) {
      hours = 0;
    }

    return { hours, minutes };
  };

  const formatTime = (hours: number) => {
    return hours < 10 ? `0${hours}:00` : `${hours}:00`;
  };

  const open = parseTime(openTime);
  const close = parseTime(closeTime);

  const timeSlots = [];

  for (let hour = open.hours; hour < close.hours; hour++) {
    timeSlots.push(formatTime(hour));
  }

  return timeSlots;
}

export const transformReservationToEvent = (reservation: any) => {
  // Extract the start and end times
  const startTime = new Date(reservation.start_time);
  const endTime = new Date(reservation.end_time);

  // Calculate the duration in hours
  const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);

  // Format the start time to 'HH:mm'
  const formattedTime = startTime.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    name:
      reservation.third_party_contact.name ||
      reservation.customer_details.full_name,
    location: reservation.reservable.name,
    time: formattedTime,
    duration: duration,
    people: reservation.expected_number_of_guests,
    status: reservation.status === 'confirmed' ? 'booked' : 'reserved',
    id: reservation._id,
  };
};
