import React from "react";

interface SelectProps {
  label?: string;
  variant?: "plain" | "coloured";
  size?: "sm" | "md" | "lg";
  placeholder?: string;
   value?: string|number;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
   options: { value: string; label: string }[];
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
}) => {
  const inputClasses = `
    border-[1px] rounded-[4px] my-[6px] font-manrope p-2 outline-none
    ${
      variant === "plain"
        ? "w-full bg-[#2E9E4E]/[4%] lg:w-[382px] h-[56px] text-gray border-gray"
        : ""
    }
    ${
      variant === "coloured"
        ? "bg-input-green w-full lg:w-[610px] h-[48px] text-gray h-auto"
        : ""
    }
  `;

  const labelClasses = `
    ${variant === "plain" ? "text-text-black" : ""}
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
      <select value={value} onChange={onChange} className={inputClasses}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
