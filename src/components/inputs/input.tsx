import React, { useState } from 'react';
import nigerianFlag from '@/src/assets/flag.png';
import Image from 'next/image';
import { BsEye, BsEyeSlash } from 'react-icons/bs';
interface InputProps {
  label?: string;
  variant?: "plain" | "coloured" | "otpCode";
  labelVariant?: "plain" | "coloured";
  type?: string;
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  name: string;
  value?: string|number;
  flag?: boolean;
  error?: string;
  [x: string]: any;

}

export const PrimaryInput: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  size,
  variant,
  labelVariant,
  name,
  flag,
  error,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputClasses = `
border-[1px] rounded-[4px] w-full p-2 outline-none flex-1 relative flex gap-1
${
  variant === 'plain'
    ? 'min-h-[56px] border-[#ADAFB5] text-gray border-gray bg-transparent'
    : variant === 'coloured'
    ? ' bg-green/[4%] border-[#DEE0E8] h-[48px] text-gray h-auto'
    : variant === 'otpCode'
    ? 'border-dark-gray h-[48px] text-gray h-auto'
    : ''
}
 `;
  const labelClasses = `
    ${labelVariant === 'coloured' ? 'text-green' : 'text-text-black'}
    ${
      size === 'sm'
        ? 'font-400 text-[12px] leading-[18px]'
        : size === 'md'
        ? 'font-400 text-[14px] leading-[20px]'
        : size === 'lg'
        ? 'font-400 text-[15px] leading-[22.4px]'
        : 'font-400 text-[15px] leading-[22.4px]'
    }
    `;
  return (
    <div className="flex flex-col gap-[2px]">
      {label && (
        <label className={labelClasses} htmlFor={name}>
          {label}
        </label>
      )}
      <div className={inputClasses}>
        {flag && (
          <span className=" inline-flex items-center px-2 py-1 text-xs font-medium leading-5 text-gray-500 bg-gray-200 rounded-full gap-2 mr-2">
            <Image
              className="flex h-auto w-auto"
              src={nigerianFlag}
              alt="Enugu SIRS"
            />
            +234
          </span>
        )}
        <input
          type={showPassword ? 'text' : type}
          name={name}
          id={name}
          placeholder={placeholder}
          value={value}
          className="bg-transparent w-full h-auto outline-none text-[#333333]"
          {...props}
        />
        {type === 'password' && (
          <div
            onClick={() => setShowPassword(!showPassword)}
            className="inline-flex items-center px-1.5 py-1 cursor-pointer"
          >
            {showPassword ? <BsEye /> : <BsEyeSlash />}
          </div>
        )}
      </div>
      {error && <small className="text-red-400">{error}</small>}
    </div>
  );
};
