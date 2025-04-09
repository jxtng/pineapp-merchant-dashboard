import React from "react";
import Select from "../select/select";
import { openingTime, closingTime } from "@/src/utils/mockdata";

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
    // Use the predefined time options from mockdata
    const options = name.toLowerCase().includes("checkin")
      ? openingTime
      : closingTime;

    // Ensure time values are in 24-hour format (HH:mm)
    return options.map((opt) => ({
      ...opt,
      value: opt.value.padStart(5, "0"), // Ensure format is HH:mm
    }));
  };

  const timeOptions = getTimeOptions();

  return (
    <Select
      options={timeOptions}
      name={name}
      placeholder={placeholder}
      label={label}
      variant="plain"
      value={value}
      onSelect={(val: { label: string; value: string }) => onChange(val.value)}
      error={error}
      disabled={disabled}
    />
  );
};

export default TimeInput;
