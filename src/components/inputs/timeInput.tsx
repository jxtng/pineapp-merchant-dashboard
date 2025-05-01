import React from "react";
import Select from "../select/select";
import { convertTo24Hour } from "@/src/utils/function";

interface TimeInputProps {
  minTime: string;
  maxTime: string;
  onChange: (selectedTime: string) => void;
  value: string;
  name: string;
  label: string;
  error: string;
  placeholder: string;
  disabled: boolean;
}

const TimeInput: React.FC<TimeInputProps> = ({
  minTime,
  maxTime,
  onChange,
  value,
  name,
  label,
  error,
  placeholder,
  disabled,
}) => {
  const getTimeOptions = () => {
    const timeOptions = [];
    // Convert min/max times to 24-hour format for comparison
    const min24 = minTime ? convertTo24Hour(minTime) : "00:00";
    const max24 = maxTime ? convertTo24Hour(maxTime) : "23:59";

    // Generate time slots in 30-minute intervals
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time24 = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;

        // Only include times within the allowed range
        if (time24 >= min24 && time24 <= max24) {
          // Convert to 12-hour format for display
          const date = new Date();
          date.setHours(hour);
          date.setMinutes(minute);
          const time12 = date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          });

          timeOptions.push({
            value: time24,
            label: time12,
          });
        }
      }
    }

    return timeOptions;
  };

  const timeOptions = getTimeOptions();

  return (
    <Select
      options={timeOptions}
      name={name}
      placeholder={placeholder}
      label={label}
      variant="coloured"
      value={value}
      onSelect={(val: { label: string; value: string }) => onChange(val.value)}
      error={error}
      disabled={disabled}
    />
  );
};

export default TimeInput;
