import React from "react";

interface SelectProps {
  label?: string;
  variant?: "plain" | "coloured";
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  error?: string;
  [anyOtherProp: string]: any;
}

export const PrimarySelection: React.FC<SelectProps> = ({
  label,
  placeholder,
  value,
  size,
  variant,
  onChange,
  options,
  error,
  ...props
}) => {
  const inputClasses = `
    border-[1px] rounded-xl my-[6px] font-manrope p-2 outline-none cursor-pointer
    ${variant === "plain" ? "w-full h-[56px] border-gray bg-white" : ""}
    ${
      variant === "coloured"
        ? "w-full lg:w-[610px] h-[48px] h-auto bg-green-50/50"
        : ""
    }
  `;

  const labelClasses = `
    ${variant === "plain" ? "text-text-neutral-800" : ""}
    ${variant === "coloured" ? "text-green" : ""}
    ${size === "sm" ? "font-400 text-[12px] leading-[18px]" : ""}
    ${size === "md" ? "font-400 text-[14px] leading-[20px]" : ""}
    ${size === "lg" ? "font-400 text-[15px] leading-[22.4px]" : ""}
    ${!size ? "font-400 text-[15px] leading-[22.4px]" : ""}
  `;

  return (
    <div className="flex flex-col gap-[2px]">
      {label && (
        <label className={labelClasses} htmlFor={label}>
          {label}
        </label>
      )}
      <select
        {...props}
        aria-label={label || placeholder || "Select an option"}
        value={value}
        onChange={onChange}
        className={inputClasses}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="cursor-pointer"
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};
