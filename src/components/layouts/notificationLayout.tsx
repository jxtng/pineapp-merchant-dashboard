import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";

type Props = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
  notificationCount?: string | number;
};

function NotificationLayout({
  setFilterOption,
  setSearchKeyword,
  notificationCount,
  children,
  filterOption,
  headerLink,
}: Props) {
  return (
    <div>
      <div className="flex flex-col space-y-5">
        <p className="text-[#008B4D] text-base">
          you have {notificationCount} notification
        </p>
        <div className="flex lg:flex-row flex-col w-full items-center justify-center mb-5">
          <div className="flex flex-row w-full items-start justify-start">
            <div className="flex flex-wrap whitespace-nowrap mb-3  gap-3 items-start">
              {headerLink?.map((orders: string, index) => (
                <button
                  className={`font-[500] capitalize  text-[16px] leading-[24px] ${
                    filterOption === orders
                      ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                      : ""
                  }`}
                  key={index}
                  onClick={() => setFilterOption(orders)}
                >
                  {orders}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-start justify-center w-fit lg:justify-end gap-3 ">
            <PrimaryButton variant="green"> Mark All as Read</PrimaryButton>
            <PrimaryButton>Delete All</PrimaryButton>
          </div>
        </div>
        <input
          placeholder="Search a name or Order"
          type="search"
          className="h-[40px] lg:h-[52px] w-full  px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>
      {children}
    </div>
  );
}

export default NotificationLayout;
