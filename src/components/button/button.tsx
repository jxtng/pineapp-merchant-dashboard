import { classNames } from "@/src/utils/function";
import React from "react";

interface ButtonProps {
  variant?:
    | "green"
    | "transparent"
    | "violet"
    | "red"
    | "fill-red"
    | "orange"
    | "black"
    | "light-green"
    | "mid-green";
  size?: "sm" | "md" | "lg";
  width?: string;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  [x: string]: any;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  variant,
  size,
  width,
  disabled,
  onClick,
  children,
  className,
  rounded,
  padding,
  ...props
}) => {
  return (
    <button
      type={props.type ?? "button"}
      className={classNames(
        width ?? "w-full",
        variant === "green"
          ? "bg-green text-white hover:enabled:bg-light-green border-none"
          : variant === "light-green"
          ? "bg-light-green text-white hover:enabled:bg-green border-none"
          : variant === "mid-green"
          ? "bg-mid-green text-white hover:enabled:bg-green border-none"
          : variant === "transparent"
          ? "bg-transparent text-light-green border border-light-green hover:enabled:bg-green hover:enabled:text-white"
          : variant === "violet"
          ? "border border-[#1C6B33] bg-white text-[#712258]"
          : variant === "red"
          ? "border border-[#CD7F32] bg-white text-[#E70000] hover:enabled:bg-red-500 hover:enabled:text-white"
          : variant === "black"
          ? "border border-[#CD7F32] bg-black text-[#E70000]"
          : variant === "orange"
          ? "bg-[#F47A36] hover:enabled:bg-[#904c27]"
          : variant === "fill-red"
          ? "bg-[#E70000] text-white hover:enabled:bg-red-700 border-none"
          : "bg-light-green text-white hover:enabled:bg-green border-none",
        disabled ? "opacity-70 cursor-not-allowed" : "",
        rounded ? "rounded-full" : "rounded-lg",
        "font-medium text-sm md:text-base whitespace-nowrap lg:text-lg rounded-lg flex font-manrope items-center justify-center flex-col text-center",
        padding ?? "px-10",
        "transition-all py-2.5",
        className
      )}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export const AddButton: React.FC<ButtonProps> = ({
  disabled,
  onClick,
  children,
  className,
}) => {
  return (
    <button
      type="button"
      className={classNames(
        "rounded-md mb-2 flex-col flex items-end justify-end text-green border-b-green border-b hover:bg-light-green/20 shadow-sm p-3 transition-colors duration-300",
        className
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export const OperatorButton: React.FC<ButtonProps> = ({
  variant,
  disabled,
  onClick,
  children,
}) => {
  const operatorClases = ` lg:w-[43px] h-[35px] w-[35px] rounded-md p3 lg:h-[48px]

${
  variant === "transparent"
    ? "   text-green bg-[#155127]/[27%] border-none "
    : variant === "green"
    ? "    text-white bg-green border-none"
    : "  text-black bg-transparent border-none "
}
  `;
  return (
    <button
      type="button"
      className={operatorClases}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export const PlainButton = ({
  disabled,
  onClick,
  active,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}) => {
  return (
    <button
      className={` ${
        active
          ? "bg-light-green hover:bg-green text-white px-[40px] "
          : " bg-transparent text-text-black px-[10px]"
      }  border-none font-medium lg:h-[3.5rem] h-[3rem] text-sm md:text-base lg:text-lg rounded-[8px] flex font-manrope items-center  justify-center flex-col text-center`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
