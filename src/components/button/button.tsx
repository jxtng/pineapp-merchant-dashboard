import React from 'react';

interface ButtonProps {
  variant?: 'green' | 'transparent';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  [x: string]: any;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  variant,
  size,
  disabled,
  onClick,
  children,
  ...props
}) => {
  const buttonClasses = `
  w-full font-medium h-[56px] rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center
    ${
      variant === 'green'
        ? 'bg-green text-white hover:bg-light-green border-none'
        : variant === 'transparent'
        ? 'bg-transparent text-green border-[1px] border-light-green hover:bg-transparent/30'
        : 'bg-light-green text-white hover:bg-green border-none'
    }
    ${size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-lg'}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
  `;

  return (
    <button
      type={props.type ?? 'button'}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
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
  const operatorClases = `

${
  variant === "transparent"
    ? "  rounded-md  w-[43px] h-[48px] text-green bg-[#155127]/[27%] border-none p-3"
    : variant === "green"
    ? " rounded-md  w-[48px] h-[48px] text-white bg-green border-none  p-3 "
    : "rounded-md  w-[48px] h-[48px] text-black bg-transparent border-none  p-3 "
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
