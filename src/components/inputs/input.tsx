'use client';

import nigerianFlag from '@/src/assets/flag.png';
import { classNames } from '@/src/utils/function';
import Image from 'next/image';
import React, { ReactNode, useState } from 'react';
import { BsEye, BsEyeSlash } from 'react-icons/bs';
import Spinner from '../spinner';
interface InputProps {
  label?: string;
  variant?: 'plain' | 'coloured' | 'otpCode' | 'white';
  labelVariant?: 'plain' | 'coloured' | 'white';
  type?: string;
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  name: string;
  value?: string | number;
  flag?: boolean;
  error?: string;
  bg?: string;
  disabled?: boolean;
  suffix?: ReactNode;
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
  bg,
  error,
  disabled,
  suffix,
  loading,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputClasses = classNames(
    bg ?? 'transparent',
    variant === 'plain'
      ? ' border-[#ADAFB5] text-gray border-gray bg-transparent'
      : variant === 'white'
      ? ' border-transparent text-gray border-gray bg-white'
      : variant === 'coloured'
      ? ' bg-green/[4%] border-[#DEE0E8] text-gray'
      : variant === 'otpCode'
      ? 'border-dark-gray text-gray '
      : ' ',
    'border rounded w-full p-2 outline-none flex-1 min-h-12 lg:min-h-14 relative flex gap-1'
  );
  const labelClasses = `
    ${
      labelVariant === 'coloured'
        ? 'text-green'
        : labelVariant === 'white'
        ? 'text-white'
        : 'text-text-black'
    }
    lg:text-[15px] font-400 text-[12px] leading-[15px] lg:leading-[22.4px]
    `;
  return (
    <div className="flex flex-col gap-[2px]">
      {label && (
        <label className={labelClasses} htmlFor={name}>
          {label}
        </label>
      )}
      {loading ? (
        <Spinner />
      ) : (
        <div className={inputClasses}>
          {suffix && (
            <span className="grid place-items-center text-base font-light leading-5 text-[#333333] mr-[1.3125rem]">
              {suffix}
            </span>
          )}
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
          {type === 'textarea' ? (
            <textarea
              name={name}
              id={name}
              placeholder={placeholder}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-[#333333]"
              {...props}
            />
          ) : (
            <input
              type={showPassword ? 'text' : type}
              name={name}
              disabled={disabled}
              id={name}
              placeholder={placeholder}
              value={value}
              className="bg-transparent w-full h-auto outline-none text-[#333333]"
              {...props}
            />
          )}
          {type === 'password' && (
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="inline-flex items-center px-1.5 py-1 cursor-pointer"
            >
              {showPassword ? <BsEye /> : <BsEyeSlash />}
            </div>
          )}
        </div>
      )}
      {error && (
        <small
          className={variant === 'white' ? 'text-red-700' : 'text-red-400'}
        >
          {error}
        </small>
      )}
    </div>
  );
};
