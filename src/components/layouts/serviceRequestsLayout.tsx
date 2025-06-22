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
  currentView: "services" | "requests"; // Added
  onSetCurrentView: (view: "services" | "requests") => void; // Added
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
  currentView,
  onSetCurrentView,
}) => {
  return (
    <div className="w-full font-manrope">
      {/* ...Page Title... */}
      <div className="flex w-full items-start lg:items-center gap-x-5 flex-col lg:flex-row mb-5 justify-between">
        <p className="text-[18px] lg:text-[25px] lg:mr-3 leading-[37px] font-semibold">
          Service Requests
        </p>
      </div>

      <div className="flex mb-8 w-full flex-col gap-4">
        {/* Row 1: Category Filters */}
        <div className="flex flex-wrap w-full gap-3 items-center">
          {/* Category Filter Buttons */}
          <button
            type="button"
            className={classNames(
              `font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm`,
              filterOption === "All"
                ? "shadow-sm border-primary text-primary" // Assuming these styles are correct for category filters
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
                  ? "shadow-sm border-primary text-primary" // Assuming these styles are correct for category filters
                  : "border-gray-50"
              )}
              key={category._id}
              onClick={() => setFilterOption(category.name)}
            >
              {category.name}
            </button>
          ))}

          {/* Add New Service Category Button */}
          <button
            type="button"
            onClick={onAddCategory}
            title="Add New Service Category"
            className="rounded-full items-center flex justify-center bg-primary w-[35.66px] h-[35.66px] font-[800] text-2xl text-white shrink-0" // Added shrink-0
          >
            +
          </button>
        </div>

        {/* Row 2: View Toggle Buttons & Action Buttons */}
        <div className="flex flex-wrap w-full gap-3 items-center mt-3">
          <PrimaryButton
            size="sm"
            variant={currentView === "requests" ? "green" : "transparent"} // Use 'green' for active
            className="w-fit"
            onClick={() => onSetCurrentView("requests")}
            className="whitespace-nowrap"
          >
            Incoming Requests
          </PrimaryButton>

          <PrimaryButton
            size="sm"
            variant={currentView === "services" ? "green" : "transparent"} // Use 'green' for active
            className="w-fit"
            onClick={() => onSetCurrentView("services")}
            className="whitespace-nowrap"
          >
            Our Service Options
          </PrimaryButton>

          <PrimaryButton
            size="sm"
            variant="transparent"
            className="w-fit"
            onClick={onAddServiceItem}
            className="whitespace-nowrap"
          >
            Upload Service Option
          </PrimaryButton>

          <PrimaryButton
            size="sm"
            variant="transparent"
            className="w-fit"
            onClick={onRequestCustomerService}
            className="whitespace-nowrap"
          >
            Request Service for Customers
          </PrimaryButton>
        </div>

        {/* Row 3: Search Bar */}
        <div className="flex w-full mt-3">
          <input
            placeholder="Search for a service or customer request..."
            type="search"
            className="h-[52px] w-full p-3 rounded-[10px] border-primary/25 border bg-green-50/50"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
      </div>

      {children}
    </div>
  );
};
