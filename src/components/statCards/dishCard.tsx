import foodImage from "@/src/assets/dashboardIcons/foodImage.png";
import bagImage from "@/src/assets/dashboardIcons/bagImage.svg"
import Image from "next/image";
import React from "react";
interface CardProps {
  icon?: string;
  quantity?: string | number;
  amount?: string | number;
  foodName?: string;
  status?: string;
  color?: string;
  statusColor?: string;
}

export const DishCard: React.FC<CardProps> = ({
  icon,
  statusColor,
  amount,
  foodName,
  status,
  color,
  quantity,
}) => {
  return (
    <div
      className={`flex font-manrope my-4  p-[6px] rounded-md  ${
        color ? color : " text-[#333333]"
      } bg-[#FFFFF0]/[40%] border-[0.5px] border-[#FD7634] flex-row items-start w-full `}
    >
      <div className="flex flex-wrap md:flex-nowrap w-full flex-1 gap-x-3 flex-row  items-start ">
        <Image alt="food" src={icon ? icon : bagImage} />
        <div className="flex flex-col justify-center w-full items-start">
          <p className="text-[16px] leading-[24px]  font-[500]">Product1</p> {/* Static Product */}
          <p className="text-[14px] leading-[21px] justify-end items-start font-[400]">
            serving size: single unit per/person
          </p>
        </div>
      </div>
      <div className="flex flex-col flex-1 w-full items-end justify-center">
        <p
          className={`text-[16px] text-end leading-[24px]  font-[400] ${
            statusColor ? statusColor : "text-[#137C43]"
          }`}
        >
          {status}
        </p>
        <p className="text-[14px] text-[#6E4C31] text-end leading-[21px] font-[400]">
          unit Price: #{amount}
        </p>
      </div>
    </div>
  );
};
