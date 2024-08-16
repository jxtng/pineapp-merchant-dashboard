import { addCommasToNumber, classNames } from "@/src/utils/function";
import Image from "next/image";
import React from "react";
import TinyBarChart from "../charts/bars/charts";
interface CardProps {
  variant?: "chairman" | "admin" | "merchant";
  styles?: string;
  tag?: string | number;
  tagSecondary?: string;
  amount?: number;
  amountSecondary?: number;
  date?: string | number;
  currency?: string;
  icon?: string;
  barColor?: string;
  tagColor?: string;
  amountColor?: string;
  dateColor?: string;
  color?: string | number;
  uData?: number[];
  isMoney?: boolean;
  xLabels?: string[];
}

export const ChairmanStatCard: React.FC<CardProps> = ({
  variant,
  styles,
  date,
  amount = 0,
  currency,
  tag,
  icon,
  amountColor,
  dateColor,
  color,
  xLabels,
  uData,
  barColor,
  tagColor,
  isMoney = true,
  tagSecondary,
  amountSecondary,
}) => {
  return (
    <div
      className={`w-full relative ${
        color ? color : "bg-transparent"
      }  flex flex-col items-start font-manrope justify-between  p-4 ${
        styles ? styles : "min-h-[140.03px] "
      }   rounded-[7.4px] border-[0.74px] border-green`}
    >
      <div
        className={` ${
          tagColor ? tagColor : "text-green"
        } font-medium text-[14.8px] leading-[20.22px]`}
      >
        {tag}
      </div>
      <div
        className={`font-manrope font-bold text-[23.68px] leading-[32.5px] mt-4 ${
          amountColor ? amountColor : "text-text-black"
        }`}
      >
        {isMoney && currency} {addCommasToNumber(amount)}
      </div>
      {tagSecondary && (
        <>
          <div
            className={` ${
              tagColor ? tagColor : "text-green"
            } font-medium text-[14.8px] leading-[20.22px]`}
          >
            {tagSecondary}
          </div>
          {amountSecondary && (
            <div
              className={`font-manrope font-bold text-[23.68px] leading-[32.5px] ${
                amountColor ? amountColor : "text-text-black"
              }`}
            >
              {isMoney && currency} {addCommasToNumber(amountSecondary)}
            </div>
          )}
        </>
      )}
      <div className="mt-auto font-manrope font-medium flex w-full items-end justify-between text-[11.84px] leading-[16.18px] ">
        <p
          className={classNames(
            dateColor,
            uData && xLabels ? "py-4" : "pt-4",
            amountColor ?? "text-text-black"
          )}
        >
          {date}
        </p>
        {uData && xLabels && (
          <TinyBarChart barColor={barColor} uData={uData} xLabels={xLabels} />
        )}
      </div>
      {icon && (
        <Image
          className={classNames(
            amount <= 0 ? "saturate-0" : "",
            "flex h-auto w-auto flex-col absolute right-[10px] top-[30px] mt-4"
          )}
          alt="icon"
          src={icon}
        />
      )}
    </div>
  );
};
