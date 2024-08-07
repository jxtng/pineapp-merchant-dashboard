import { classNames } from '@/src/utils/function';
import React from 'react';

interface ButtonProps {
  variant?: "green" | "transparent";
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
  ...props
}) => {
  const buttonClasses = `
   ${
     width ?? "w-full"
   } font-medium lg:h-[3.5rem] h-[3rem]  text-sm md:text-base lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center
    ${
      variant === "green"
        ? "bg-green text-white hover:bg-light-green border-none"
        : variant === "transparent"
        ? "bg-transparent text-green border-[1px] border-light-green hover:bg-transparent/30"
        : "bg-light-green text-white hover:bg-green border-none"
    }

    ${disabled ? "opacity-50 cursor-not-allowed" : ""}
  `;

  return (
    <button
      type={props.type ?? "button"}
      className={classNames(
        className ?? "lg:h-[3.5rem] h-[3rem] w-full ",

        variant === "green"
          ? "bg-green text-white hover:bg-light-green border-none"
          : variant === "transparent"
          ? "bg-transparent text-green border border-light-green hover:bg-green hover:text-white"
          : variant === "violet"
          ? "border border-[#1C6B33] bg-white text-[#712258]"
          : "bg-light-green text-white hover:bg-green border-none",
        disabled ? "opacity-50 cursor-not-allowed" : "",
        " font-medium text-sm md:text-base whitespace-nowrap  lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center "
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
}) => {
  return (
    <button
      type="button"
      className=" rounded-md  mb-2 flex-col flex items-end justify-end text-green border-b-green border-b  shadow-sm  p-3 "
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
  variant === 'transparent'
    ? '   text-green bg-[#155127]/[27%] border-none '
    : variant === 'green'
    ? '    text-white bg-green border-none'
    : '  text-black bg-transparent border-none '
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
          ? 'bg-light-green hover:bg-green text-white px-[40px] '
          : ' bg-transparent text-text-black px-[10px]'
      }  border-none font-medium lg:h-[3.5rem] h-[3rem] text-sm md:text-base lg:text-lg rounded-[8px] flex font-manrope items-center  justify-center flex-col text-center`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
