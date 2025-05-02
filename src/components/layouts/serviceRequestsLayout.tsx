import { ReactNode } from "react";
import { classNames } from "@/src/utils/function";
import { PrimaryButton } from "../button/button";

type ServiceRequestsLayoutProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  categories?: any[];
  onAddCategory?: () => void;
  onAddServiceItem?: () => void;
  onRequestCustomerService?: () => void;
};

export const ServiceRequestsLayout: React.FC<ServiceRequestsLayoutProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  categories = [],
  onAddCategory,
  onAddServiceItem,
  onRequestCustomerService,
}) => {
  return (
    <div className="w-full font-manrope">
      <div className="flex w-full items-start lg:items-center gap-x-5 flex-col lg:flex-row mb-5 justify-between">
        <p className="text-[18px] lg:text-[25px] lg:mr-3 leading-[37px] font-semibold">
          Service Requests
        </p>
      </div>

      <div className="flex mb-8 w-full flex-col gap-6">
        <div className="flex flex-row w-full items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center justify-start">
            <button
              type="button"
              className={classNames(
                `font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm`,
                filterOption === "All"
                  ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                  : "border-gray-50"
              )}
              onClick={() => setFilterOption("All")}
            >
              All
            </button>

            {categories.map((category) => (
              <button
                type="button"
                className={classNames(
                  `font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm`,
                  filterOption === category.name
                    ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                    : "border-gray-50"
                )}
                key={category._id}
                onClick={() => setFilterOption(category.name)}
              >
                {category.name}
              </button>
            ))}

            <button
              type="button"
              onClick={onAddCategory}
              title="Add New Service Category"
              className="rounded-full items-center block bg-[#008B4D] w-[35.66px] h-[35.66px] justify-center font-[800] text-2xl text-white"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 flex-wrap">
          <input
            placeholder="Search for a service..."
            type="search"
            className="h-[52px] flex-1 lg:flex-initial lg:w-[450px] p-3 rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-green-50/50"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />

          <div className="flex gap-3">
            <PrimaryButton
              size="sm"
              variant="transparent"
              width="w-fit"
              onClick={onAddServiceItem}
            >
              Upload Service Request
            </PrimaryButton>

            <PrimaryButton
              size="sm"
              width="w-fit"
              onClick={onRequestCustomerService}
            >
              Request Service for Customers
            </PrimaryButton>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
};
