import { addCommasToNumber, classNames } from "@/src/utils/function";
import Image from "next/image";
import React from "react";
import { PrimaryButton } from "../button/button";
import TinyBarChart from "../charts/bars/charts";
import Modal, { useModal } from "../modals/modal";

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
            "text-text-black"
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

export const TaxAction = () => {
    const { isOpen, openModal, closeModal } = useModal();
  return (
    <div>
      <div className="flex gap-8 items-start w-full">
        <div className="flex flex-col flex-1 gap-8 p-6">
          <div>
            <p className="text-3xl font-medium font-manrope">
              Welcome Business Owner 👌🏼
            </p>
            <p className="text-sm font-normal font-manrope">
              Easily view your business revenue by selecting a specific date or
              month. You can also manage staff salary payments and handle
              purchase taxes directly from the Wallet and Payment section.
            </p>
          </div>
          <div
            className={`w-full relative flex-col gap-5 bg-transparent  items-start font-manrope justify-between  p-4 min-h-[140.03px] rounded-[7.4px] border-[0.74px] border-green`}
          >
            <div className=" text-black ">
              <p className="font-manrope text-sm font-normal ">
                Wallet Balance
              </p>
              <p className="text-3xl font-bold">$0.00</p>
            </div>

            <div className="flex justify-between gap-6 w-full items-center">
              <PrimaryButton
                variant="transparent"
                className="font-medium mx-12 my-3 text-green lg:h-[3.5rem] h-[3rem] text-sm md:text-base whitespace-nowrap  lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center border=white border-[1px]"
              >
                View Details →
              </PrimaryButton>
            </div>
          </div>
          <PrimaryButton onClick={() => openModal()} variant="transparent">
            Pay Purchase tax
          </PrimaryButton>
        </div>
        <div className="flex flex-col flex-1 gap-8 p-6">
          <div>
            <p className="text-3xl font-medium font-manrope">Fund Wallet 👌🏼</p>
            <p className="text-sm font-normal font-manrope">
              Fund your Pine Business Grow Wallet and easily make your business
              purchase tax fee and also make staff salary from this wallet
            </p>
          </div>
          <div
            className={`w-full relative flex-col gap-5 bg-green  flex items-start font-manrope justify-between  p-4 min-h-[140.03px] rounded-[7.4px] border-[0.74px] border-green`}
          >
            <div className=" text-white ">
              <p className="font-manrope text-sm font-normal ">
                Wallet Balance
              </p>
              <p className="text-3xl font-bold">$0.00</p>
            </div>

            <div className="flex justify-between gap-6 w-full items-center">
              <PrimaryButton
                variant="transparent"
                className="font-medium text-white lg:h-[3.5rem] h-[3rem] text-sm md:text-base whitespace-nowrap  lg:text-lg rounded-[8px] flex font-manrope items-center px-[40px] justify-center flex-col text-center border=white border-[1px]"
              >
                Withdraw funds →
              </PrimaryButton>
              <PrimaryButton className="lg:h-[3.5rem] h-[3rem] shadow-2xl bg-[#155127]">
                Fund Wallet →
              </PrimaryButton>
            </div>
          </div>
          <PrimaryButton variant="transparent">Pay Staff Salary</PrimaryButton>
        </div>
      </div>
      {isOpen && <Modal isOpen={isOpen}>"hrllo"</Modal>}
    </div>
  );
};
