import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
};

export const MenuLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  newOrder,
}) => {
  return (
    <div className="w-full font-manrope">
      <div className="flex items-center space-x-5 flex-row my-5">
        <p className="text-[25px] mr-3 leading-[37px] font-[500]">Categories</p>
        <input
          placeholder="Search a name or Order"
          type="search"
          className="h-[52px] w-[409px] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>
      <div className="flex mb-[40px] w-full flex-row items-start justify-between ">
        <div className="flex flex-x row items-start justify-center">
          <div className="flex flex-row gap-3 items-start">
            {headerLink?.map((menu: string, index) => (
              <button
                className={`font-[500] text-[16px] leading-[24px] ${
                  filterOption === menu
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setFilterOption(menu)}
              >
                {menu}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-row gap-3">
          {newOrder && (
            <PrimaryButton size="sm" width="w-fit">
              New Order
            </PrimaryButton>
          )}
        </div>
      </div>
      {children}
    </div>
  );
};
