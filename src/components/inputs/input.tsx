"use client";
import { classNames } from "@/lib/utils";
import React, { ReactNode, useState, forwardRef, useId } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import LegacySpinner from "../spinner";
import { replace } from "lodash";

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
        ? "border-gray-400 border-transparent bg-white"
        : variant === "coloured"
          ? "bg-green/[4%] border-primary/10"
          : variant === "otpCode"
            ? "border-gray-500"
            : "border-neutral-800/30 focus-within:border-neutral-800/80",
    "relative flex w-full gap-2 rounded-[10px] border px-4 py-2.5 transition-all outline-none focus-within:border-primary/80",
    "disabled:cursor-not-allowed disabled:bg-stone-200 has-disabled:cursor-not-allowed has-disabled:bg-stone-200",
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
    ref,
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
      <div className="flex w-full flex-col gap-2">
        {label && (
          <label
            className={classNames(
              "text-base font-medium text-neutral-800",
              labelVariant === "coloured" && "text-green",
              labelVariant === "white" && "text-white",
            )}
            htmlFor={id}
          >
            {label}
          </label>
        )}

        {isLoading ? (
          <LegacySpinner />
        ) : (
          <div
            className={classNames(
              getInputClassName(variant),
              bg ?? "bg-transparent",
            )}
          >
            {suffix && (
              <span className="mr-5.25 grid place-items-center text-base leading-5 font-light text-neutral-800">
                {suffix}
              </span>
            )}

            {type === "textarea" ? (
              <textarea
                id={id}
                ref={ref as React.LegacyRef<HTMLTextAreaElement>}
                className="h-auto w-full bg-transparent text-neutral-800 outline-none"
                {...(props as React.ComponentProps<"textarea">)}
              />
            ) : type === "number" ? (
              <FormattedNumberInput
                ref={ref}
                id={id}
                className="h-auto w-full bg-transparent text-neutral-800 outline-none"
                {...props}
                value={
                  Array.isArray(props.value) ? props.value[0] : props.value
                }
              />
            ) : (
              <input
                type={showPassword ? "text" : type}
                id={id}
                ref={ref}
                className="h-auto w-full bg-transparent text-neutral-800 outline-none"
                {...props}
              />
            )}

            {type === "password" && (
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="inline-flex cursor-pointer items-center px-1.5 py-1 text-[#333]"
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
  },
);

PrimaryInput.displayName = "PrimaryInput";

const toFormattedInput = (value: string | number) => {
  return (
    String(value)
      // Remove unwanted characters
      .replace(/(?<=.+)-|[^\d-.]|(?<=\..*)\./g, "")
      // Format value by separating each 3 digits with , eg 1000 = 1,000
      .replace(/(?<!\.\d*)(\d)(?=(\d{3})+(?!\d))/g, "$1,")
  );
};
const toRawInput = (input: string) => input.replace(/,/g, "");

const FormattedNumberInput = ({
  value: controlledValue,
  onChange,
  ...props
}: React.ComponentProps<"input"> & { value?: string | number }) => {
  const [_value, _setValue] = useState("");

  // Handling controlled and uncontrolled inputs
  const value = toFormattedInput(controlledValue ?? _value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = toRawInput(e.target.value);

    _setValue(rawValue);
    onChange?.({ ...e, target: { ...e.target, value: rawValue } });
  };

  return <input type="text" {...props} value={value} onChange={handleChange} />;
};
