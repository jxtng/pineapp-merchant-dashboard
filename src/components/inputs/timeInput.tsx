import React from 'react';
import Select from '../select/select';

interface TimeInputProps {
  minTime: string; // e.g. '0:00'
  maxTime: string; // e.g. '11:00'
  onChange: (selectedTime: string) => void;
  value: string;
  name: string;
  label: string;
  error: string;
  placeholder: string;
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
}) => {
  const generateTimeOptions = (minTime: string, maxTime: string) => {
    const options: Record<string, string>[] = [];
    const [minHour, minMinute] = minTime.split(':').map(Number);
    const [maxHour, maxMinute] = maxTime.split(':').map(Number);

    for (let hour = minHour; hour <= maxHour; hour++) {
      for (let minute = 0; minute < 60; minute += 60) {
        // 15 minute increments
        if (hour === maxHour && minute > maxMinute) break;
        const timeOption = {
          label: `${hour.toString().padStart(2, '0')}:${minute
            .toString()
            .padStart(2, '0')}`,
        };
        options.push(timeOption);
      }
    }

    return options;
  };

  const timeOptions = generateTimeOptions(minTime, maxTime);

  return (
    <Select
      options={timeOptions}
      name={name}
      placeholder={placeholder}
      label={label}
      variant="plain"
      value={value}
      onSelect={(val: { label: string }) => onChange(val.label)}
      error={error}
    />
  );
};

export default TimeInput;
