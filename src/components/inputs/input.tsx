"use client";
import nigerianFlag from "@/src/assets/flag.png";
import { classNames } from "@/src/utils/function";
import Image from "next/image";
import React, { ReactNode, useState } from "react";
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
  flag?: boolean;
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

export const PrimaryInput: React.FC<InputProps> = ({
  label,
  type = "text",
  placeholder,
  value,
  size,
  variant,
  labelVariant,
  name,
  flag,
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

  const inputClasses = classNames(
    variant === "plain"
      ? `border-primary/30 bg-transparent ${
          isFocused ? "border-primary/80" : ""
        }`
      : variant === "white"
      ? `border-transparent border-gray bg-white ${
          isFocused ? "border-primary/80" : ""
        }`
      : variant === "coloured"
      ? `bg-green/[4%] border-primary/10 ${
          isFocused ? "border-primary/80" : ""
        }`
      : variant === "otpCode"
      ? `border-dark-gray ${isFocused ? "border-primary/80" : ""}`
      : `border-neutral-800/30 ${isFocused ? "border-neutral-800/80" : ""}`,
    disabled ? "cursor-not-allowed bg-stone-200" : "",
    `border rounded-[10px] w-full py-2.5 px-4 outline-none relative flex gap-2 transition-all ${
      isFocused ? "border-primary" : ""
    }`,
    bg ?? "bg-transparent"
  );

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
          className={inputClasses}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          {suffix && (
            <span className="grid place-items-center text-base font-light leading-5 text-primary-neutral-800 mr-[1.3125rem]">
              {suffix}
            </span>
          )}

          {flag && (
            <span
              className={`inline-flex items-center text-base font-medium leading-5 ${
                isFocused || value
                  ? "text-primary-neutral-800"
                  : "text-gray-500"
              } gap-2 px-2 pr-6`}
            >
              <Image
                className="flex h-auto w-5"
                src={nigerianFlag}
                alt="Nigerian Flag"
              />
              +234
            </span>
          )}

          {type === "textarea" ? (
            <textarea
              name={name}
              id={name}
              placeholder={placeholder}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-primary-neutral-800"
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
              className="bg-transparent w-full h-auto outline-none text-primary-neutral-800"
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
              className="bg-transparent w-full h-auto outline-none text-primary-neutral-800"
              {...props}
            />
          )}

          {type === "password" && (
            <div
              onClick={() => setShowPassword(!showPassword)}
              className={`inline-flex items-center px-1.5 py-1 cursor-pointer ${
                isFocused ? "text-[#333]" : "text-[#666]"
              }`}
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
