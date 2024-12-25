import foodImage from "@/src/assets/dashboardIcons/foodImage.png";
import bagImage from "@/src/assets/dashboardIcons/bagImage.svg";
import Image from "next/image";
import React from "react";
interface CardProps {
  icon?: string;
  image?: string;
  quantity?: string | number;
  amount?: string | number;
  price?: string | number;
  foodName?: string;
  name?: string;
  status?: "Out of Stock" | "Low Stock" | "Available";
  color?: string;
  statusColor?: string;
  description?: string;
}

export const DishCard: React.FC<CardProps> = ({
  icon,
  /*   statusColor, */
  image,
  amount,
  price,
  foodName,
  name,
  status,
  color,
  description,
}) => {
  const statusColor =
    status === "Out of Stock"
      ? "#D20606"
      : status === "Low Stock"
      ? "#FF7043"
      : "#008B4D";
  return (
    <div
      className={`flex font-manrope my-4  p-[6px] rounded-md  ${
        color ? color : " text-[#333333]"
      } bg-[#FFFFF0]/[40%] border-[0.5px] border-[#008B4D80] flex-row items-start w-full `}
    >
      <div className="flex flex-wrap md:flex-nowrap w-full flex-1 gap-x-3 flex-row  items-start ">
        <div
          className="rounded-md border-[1px]"
          style={{ borderColor: "#008B4D80", padding: " 9px 19px" }}
        >
          <Image
            alt="product"
            src={image ? image : bagImage}
            width={50}
            height={50}
            className="object-cover rounded-md"
          />
        </div>
        <div className="flex flex-col justify-center text-[#333333] w-full items-start">
          <p className="text-[16px] leading-[24px] text-[#333333] font-[500]">
            {name}
          </p>{" "}
          {/* Static Product */}
          <p className="text-[14px] leading-[21px] text-[#333333] justify-end items-start font-[400]">
            serving size: single unit per/person
          </p>
        </div>
      </div>
      <div className="flex flex-col flex-1 w-full items-end justify-center">
        <p
          className="text-[16px] text-end leading-[24px] font-[400]"
          style={{ color: statusColor }}
        >
          {status}
        </p>
        <p className="text-[14px] text-[#6E4C31] text-end leading-[21px] font-[400]">
          {/* unit Price: #{amount} */}
          Unit Price: #{price}
          {/* // unit Price: #55 */}
        </p>
      </div>
    </div>
  );
};
