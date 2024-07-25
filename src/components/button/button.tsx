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
