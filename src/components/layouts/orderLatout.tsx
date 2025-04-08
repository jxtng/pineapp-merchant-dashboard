import Link from "next/link";
import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  setOpen?: () => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
};

export const OrderLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  newOrder,
  setOpen,
}) => {
  return (
    <div className="w-full font-manrope">
      <div className="flex mb-[40px] w-full flex-col lg:flex-row items-start justify-between ">
        <div className="flex w-full items-start justify-start flex-1">
          <div className="flex flex-wrap whitespace-nowrap mb-3  gap-4 items-start">
            {headerLink?.map((orders: string, index) => (
              <button
                type="button"
                className={`font-[500]  text-[16px] leading-[24px] capitalize ${
                  filterOption === orders
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setFilterOption(orders)}
              >
                {orders.toLowerCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end flex-col lg:flex-row gap-3">
          {newOrder && (
            <input
              placeholder="Search for a product..."
              type="search"
              className="h-[40px] lg:h-[54px] w-full lg:w-[409px] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          )}
          {newOrder && (
            <PrimaryButton size="sm" width="w-fit">
              <Link href="/admin/order/new">New Order</Link>
            </PrimaryButton>
          )}
          {!newOrder && (
            <PrimaryButton onClick={() => (setOpen ? setOpen() : null)}>
              Scan Item
            </PrimaryButton>
          )}
        </div>
      </div>
      {children}
    </div>
  );
};
