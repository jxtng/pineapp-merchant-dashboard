import chicken from "@/src/assets/dashboardIcons/chicken.svg";
import pizza from "@/src/assets/dashboardIcons/pizza.svg";
import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import Image from "next/image";
import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";
import { NewCartegoryCard } from "../statCards/orderCard";
type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newOrder?: boolean;
};

export const InventoryLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  newOrder,
}) => {
  return (
    <div className="w-full font-manrope">
      <div className="flex my-3 w-full justify-between items-start whitespace-nowrap">
        <p className="text-[25px] flex gap-2 items-center leading-[37px] whitespace-nowrap font-[500]">
          Categories <Image src={settingsIcon} alt="" />
        </p>
        <div className="w-fit">
          <PrimaryButton variant="green">Add New Categories</PrimaryButton>
        </div>
      </div>
      <div className="flex gap-2 overflow-scroll w-full items-start">
        {categories.map((items, i) => (
          <NewCartegoryCard
            key={i}
            icon={items.icon}
            desc={items.desc}
            status={items.status}
            name={items.name}
          />
        ))}
      </div>

      <div className="flex my-3 w-full justify-between items-start whitespace-nowrap">
        <p className="text-[25px] flex gap-2 items-center leading-[37px] whitespace-nowrap font-[500]">
          Categories <Image src={settingsIcon} alt="" />
        </p>
        <div className="w-fit">
          <PrimaryButton variant="green">Add New Categories</PrimaryButton>
        </div>
      </div>
      <div className="flex mb-[40px]  w-full flex-row items-center gap-3 justify-between ">
        <div className="flex flex-row whitespace-nowrap items-start justify-center">
          <div className="flex flex-row gap-3 items-start">
            {headerLink?.map((menu: string, index) => (
              <button
                className={`font-[500] text-[16px] leading-[24px] ${
                  filterOption === menu
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]"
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
        <div className="flex w-full items-stretch my-5">
          <input
            placeholder="Search a name or Order"
            type="search"
            className="h-[52px] w-full px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
        <div className="flex whitespace-nowrap flex-row gap-3">
          {/* <Select name="Filter" options={} >

          </Select> */}
        </div>
      </div>
      {children}
    </div>
  );
};

const categories = [
  { icon: chicken, desc: "20", name: "Chicken", status: false },

  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: true },
  { icon: pizza, desc: "20", name: "pizza", status: false },
];
