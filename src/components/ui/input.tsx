"use client";
import * as React from "react";

import { cn } from "@/lib/utils";
import { FormControl } from "./form";
import { Button } from "./button";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { IconType } from "react-icons/lib";

type InputProps = {
  formControl?: boolean;
  icon?: IconType;
  iconPosition?: "start" | "end";
  classNames?: Partial<Record<"root" | "input" | "icon", string>>;
};

export const inputSizeClassName =
  "h-12 w-full min-w-0 rounded-md text-base file:h-12 shadow-xs";

// This function is used to generate the className for the input-looking elements such as date, select, combobox...
export const getInputClassName = ({
  className,
  icon,
  iconPosition,
  placeholder,
}: {
  className?: string;
  icon?: boolean | React.ReactNode;
  iconPosition?: "start" | "end";
  placeholder?: boolean | string;
} = {}) =>
  cn(
    inputSizeClassName,
    "flex border border-input bg-transparent transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:border-0 file:bg-transparent file:text-base file:font-medium file:text-foreground placeholder:text-base placeholder:text-muted-foreground hover:bg-gray-50 focus:bg-gray-50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-50 md:text-base dark:bg-input/30",
    "focus-visible:border-ring has-data-[placeholder]:text-muted-foreground",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
    // For spacings (and normalizing buttons) in particular
    "flex items-center gap-2 px-4 py-1",
    // Icons
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    placeholder && "text-muted-foreground",
    className,
    icon && iconPosition === "start" && "pl-11",
    icon && iconPosition === "end" && "pr-11",
  );

export function Input({
  type,
  className,
  classNames,
  formControl,
  icon: Icon,
  iconPosition = "start",
  ...props
}: React.ComponentProps<"input"> & InputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  let input = (
    <input
      data-slot="input"
      className={getInputClassName({ className, icon: !!Icon, iconPosition })}
      type={type === "password" && showPassword ? "text" : type}
      {...props}
    />
  );

  if (formControl) input = <FormControl>{input}</FormControl>;

  if (Icon || type === "password") {
    input = (
      <div
        className={cn(
          "group relative h-fit has-disabled:cursor-not-allowed",
          classNames?.root,
        )}
      >
        {Icon && (
          <Icon
            className={cn(
              "absolute top-1/2 -translate-y-1/2 group-has-[:disabled]:opacity-50",
              iconPosition === "start" && "left-4",
              iconPosition === "end" && "right-4",
              classNames?.icon,
            )}
          />
        )}
        {input}
        {type === "password" && (
          <Button
            variant="ghost"
            size="icon"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-1/2 right-0 h-full -translate-y-1/2 cursor-pointer"
            disabled={props.disabled}
            data-toggle="password-visibility"
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </Button>
        )}
      </div>
    );
  }

  return input;
}
