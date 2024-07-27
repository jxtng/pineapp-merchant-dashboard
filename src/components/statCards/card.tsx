import { addCommasToNumber, classNames } from '@/src/utils/function';
import Image from 'next/image';
import React from 'react';
interface CardProps {
  variant?: 'chairman' | 'admin' | 'merchant';
  size?: 'sm' | 'md' | 'lg';
  tag?: string | number;
  amount?: number;
  date?: string | number;
  currency?: string;
  icon?: string;
}

export const ChairmanStatCard: React.FC<CardProps> = ({
  variant,
  size,
  date,
  amount = 0,
  currency,
  tag,
  icon,
}) => {
  return (
    <div className="w-full relative bg-transparent flex flex-col items-start font-manrope justify-between  p-4 lg:max-w-[287.93px] h-[140.03px]  rounded-[7.4px] border-[0.74px] border-green">
      <div className="text-green font-medium text-[14.8px] leading-[20.22px]">
        {tag}
      </div>
      <div className="font-manrope font-bold text-[23.68px] leading-[32.5px]">
        {currency} {addCommasToNumber(amount)}
      </div>
      <div className="font-manrope font-medium text-[11.84px] leading-[16.18px] ">
        {date}
      </div>
      {icon && ( // Only render the Image if icon is defined
        <Image
          className={classNames(
            amount <= 0 ? 'saturate-0' : '',
            'flex h-auto w-auto flex-col absolute right-[10px] top-[30px] mt-4'
          )}
          alt="icon"
          src={icon}
        />
      )}
    </div>
  );
};
