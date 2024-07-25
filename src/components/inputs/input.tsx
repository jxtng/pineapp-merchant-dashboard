import React from "react";

interface InputProps {
  label?: string;
  variant?: "plain" | "coloured" | "otpCode";
  type?: string;
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  //   className?: string;
}

export const PrimaryInput: React.FC<InputProps> = ({
  label,
  type = "text",
  placeholder,
  value,
  size,
  variant,
  onChange,
}) => {
  const inputClasses = `
border-[1px] rounded-[4px] my-[6px]  font-manrope p-2 outline-none
${
  variant === "plain"
    ? "w-full bg-[#2E9E4E]/[4%] lg:w-[382px] h-[56px] text-gray border-gray"
    : variant === "coloured"
    ? " bg-input-green w-full lg:w-[610px] h-[48px] text-gray h-auto"
    : variant === "otpCode"
    ? "border-dark-gray w-[43px] h-[48px] text-gray h-auto"
    : ""
}
 `;
  const labelClasses = `
    ${
      variant === "plain"
        ? "text-text-black"
        : variant === "coloured"
        ? "text-green"
        : variant === "otpCode"
        ? ""
        : ""
    }
    ${
      size === "sm"
        ? "font-400 text-[12px] leading-[18px]"
        : size === "md"
        ? "font-400 text-[14px] leading-[20px]"
        : size === "lg"
        ? "font-400 text-[15px] leading-[22.4px]"
        : "font-400 text-[15px] leading-[22.4px]"
    }
    `;
  return (
    <div className="flex flex-col gap-[2px]">
      {label && (
        <label className={labelClasses} htmlFor={label}>
          {label}
        </label>
      )}
      <input

        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={inputClasses}
      />
    </div>
  );
};
