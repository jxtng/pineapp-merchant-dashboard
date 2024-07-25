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

// export const StatCard: React.FC<CardProps> = ({ size, variant }) => {
//   const cardClasses = `
// ${
//   variant === "chairman"
//     ? "w-full lg:w-[287.93px] h-[140.03px]  rounded-[7.4px] border-[0.74px] border-gray"
//     : variant === "admin"
//     ? ""
//     : variant === "merchant"
//     ? ""
//     : ""
// }
//  ${size === "sm" ? "" : size === "md" ? "" : size === "lg" ? "" : ""}
//  `;

//   return <div className="flex flex-col gap-2"></div>;
// };

export const ChairmanStatCard: React.FC<CardProps> = ({
  variant,
  size,
  date,
  amount,
  currency,
  tag,
  icon,
}) => {
  return (
    <div className="w-full relative bg-transparent flex flex-col items-start font-manrope justify-between  p-4 lg:w-[287.93px] h-[140.03px]  rounded-[7.4px] border-[0.74px] border-green">
      <div className="text-green font-500 text-[14.8px] leading-[20.22px]">
        {tag}
      </div>
      <div className="font-manrope font-700 text-[23.68px] leading-[32.5px] text-white">
        {currency} {amount}
      </div>
      <div className="font-manrope font-500 text-white text-[11.84px] leading-[16.18px] ">
        {date}
      </div>
      {icon && ( // Only render the Image if icon is defined
        <Image
          className="flex h-auto w-auto flex-col absolute right-[10px] top-[30px]"
          alt="icon"
          src={icon}
        />
      )}
    </div>
  );
};
