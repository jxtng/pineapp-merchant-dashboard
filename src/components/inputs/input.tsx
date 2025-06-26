"use client";
import { classNames } from "@/src/utils/function";
import { ReactNode, useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Spinner from "../spinner";

interface InputProps {
  label?: string;
  variant?: "plain" | "coloured" | "otpCode" | "white";
  labelVariant?: "plain" | "coloured" | "white";
  type?: string;
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  name: string;
  value?: string | number;
  error?: string;
  bg?: string;
  disabled?: boolean;
  suffix?: ReactNode;
  options?: { label: string; value: string }[];
  min?: number;
  max?: number;
  step?: number;
  [x: string]: any;
}

export const getInputClassName = (variant: InputProps["variant"] = "plain") =>
  classNames(
    variant === "plain"
      ? "border-primary/30 bg-transparent"
      : variant === "white"
      ? "border-transparent border-gray bg-white"
      : variant === "coloured"
      ? "bg-green/[4%] border-primary/10"
      : variant === "otpCode"
      ? "border-dark-gray"
      : "border-neutral-800/30 focus-within:border-neutral-800/80",
    "focus-within:border-primary/80 border rounded-[10px] w-full py-2.5 px-4 outline-none relative flex gap-2 transition-all",
    "has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-stone-200 disabled:cursor-not-allowed disabled:bg-stone-200"
  );

export const PrimaryInput: React.FC<InputProps> = ({
  label,
  type = "text",
  placeholder,
  value,
  size,
  variant,
  labelVariant,
  name,
  bg,
  error,
  disabled,
  suffix,
  options,
  loading,
  min,
  max,
  step,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const labelClasses = `font-medium text-base
    ${
      labelVariant === "coloured"
        ? "text-green"
        : labelVariant === "white"
        ? "text-white"
        : "text-neutral-800"
    }`;

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^[0-9]*\.?[0-9]*$/.test(value)) {
      if (props.onChange) {
        props.onChange(e);
      }
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className={labelClasses} htmlFor={name}>
          {label}
        </label>
      )}

      {loading ? (
        <Spinner />
      ) : (
        <div
          className={classNames(
            getInputClassName(variant),
            bg ?? "bg-transparent"
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          {suffix && (
            <span className="grid place-items-center text-base font-light leading-5 text-neutral-800 mr-[1.3125rem]">
              {suffix}
            </span>
          )}

          {type === "textarea" ? (
            <textarea
              name={name}
              id={name}
              placeholder={placeholder}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-neutral-800"
              {...props}
            />
          ) : type === "select" && options ? (
            <select
              name={name}
              id={name}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-neutral-800"
              {...props}
            >
              <option value="" disabled>
                {placeholder}
              </option>

              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : type === "number" ? (
            <input
              type="text"
              inputMode="decimal"
              pattern="[0-9]*\.?[0-9]*"
              name={name}
              disabled={disabled}
              id={name}
              min={min}
              max={max}
              step={step}
              placeholder={placeholder}
              value={value}
              onChange={handleNumberInput}
              className="bg-transparent w-full h-auto outline-none text-neutral-800"
              {...props}
            />
          ) : (
            <input
              type={showPassword ? "text" : type}
              name={name}
              disabled={disabled}
              id={name}
              placeholder={placeholder}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-neutral-800"
              {...props}
            />
          )}

          {type === "password" && (
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="inline-flex items-center px-1.5 py-1 cursor-pointer text-[#333]"
            >
              {showPassword ? <BsEye /> : <BsEyeSlash />}
            </div>
          )}
        </div>
      )}

      {error && (
        <small
          className={variant === "white" ? "text-red-700" : "text-red-400"}
        >
          {error}
        </small>
      )}
    </div>
  );
};
