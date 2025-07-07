"use client";
import { classNames } from "@/src/utils/function";
import React, { ReactNode, useState, forwardRef, useId } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Spinner from "../spinner";

interface InputProps extends Omit<React.ComponentProps<"input">, "size"> {
  label?: string;
  variant?: "plain" | "coloured" | "otpCode" | "white";
  labelVariant?: "plain" | "coloured" | "white";
  size?: "sm" | "md" | "lg";
  error?: string;
  bg?: string;
  suffix?: ReactNode;
  isLoading?: boolean;
  // [x: string]: any;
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

export const PrimaryInput = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = "text",
      id: controlledId,
      size,
      variant,
      labelVariant,
      bg,
      error,
      suffix,
      isLoading,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const _id = useId();
    const id = controlledId ?? _id;

    const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (value === "" || /^-?\d+(?:\.\d+)?$/i.test(value)) {
        props.onChange?.(e);
      }
    };

    return (
      <div className="flex flex-col gap-2 w-full">
        {label && (
          <label
            className={classNames(
              "font-medium text-base text-neutral-800",
              labelVariant === "coloured" && "text-green",
              labelVariant === "white" && "text-white"
            )}
            htmlFor={id}
          >
            {label}
          </label>
        )}

        {isLoading ? (
          <Spinner />
        ) : (
          <div
            className={classNames(
              getInputClassName(variant),
              bg ?? "bg-transparent"
            )}
          >
            {suffix && (
              <span className="grid place-items-center text-base font-light leading-5 text-neutral-800 mr-[1.3125rem]">
                {suffix}
              </span>
            )}

            {type === "textarea" ? (
              <textarea
                id={id}
                ref={ref as React.LegacyRef<HTMLTextAreaElement>}
                className="bg-transparent w-full h-auto outline-none text-neutral-800"
                {...(props as React.ComponentProps<"textarea">)}
              />
            ) : type === "number" ? (
              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]*\.?[0-9]*"
                id={id}
                ref={ref}
                className="bg-transparent w-full h-auto outline-none text-neutral-800"
                {...props}
                onChange={handleNumberInput}
              />
            ) : (
              <input
                type={showPassword ? "text" : type}
                id={id}
                ref={ref}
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
  }
);

PrimaryInput.displayName = "PrimaryInput";
