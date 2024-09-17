import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { PrimaryButton } from "../button/button";
import SidebarOptions from "./sidebarOptions";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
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
}) => {

  //  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  //  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  //  const [sidebarTitle, setSidebarTitle] = useState("");
  return (
    <div className="w-full font-manrope">
      <div className="flex mb-[40px] w-full flex-col lg:flex-row items-start justify-between ">
        <div className="flex flex-row w-full items-start justify-start">
          <div className="flex flex-wrap whitespace-nowrap mb-3  gap-3 items-start">
            {headerLink?.map((orders: string, index) => (
              <button
                className={`font-[500]  text-[16px] leading-[24px] ${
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
        <div className="flex w-full justify-end flex-col lg:flex-row gap-3">
          <input
            placeholder="Search a name or Order"
            type="search"
            className="h-[40px] lg:h-[52px] w-full lg:w-[409px] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          {newOrder && (
            <PrimaryButton size="sm" width="w-fit">
              <Link href="/admin/order/new">New Order</Link>
            </PrimaryButton>
          )}
        </div>
      </div>
      {children}
      {/* <SidebarOptions >{sidebarChildren}</SidebarOptions> */}
    </div>
  );
};
