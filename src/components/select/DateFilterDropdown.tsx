"use client";
import { classNames } from "@/src/utils/function";
import { useRef, useState } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";

type DateFilterOption = {
  label: string;
  value: string;
};

type DateFilterDropdownProps = {
  value: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const dateFilterOptions: DateFilterOption[] = [
  { label: "All", value: "All" },
  { label: "Today", value: "Today" },
  { label: "Last 7 Days", value: "Week" },
  { label: "Last 30 Days", value: "Month" },
];

const DateFilterDropdown = ({
  value,
  onSelect,
  placeholder = "Filter by date",
  className = "",
}: DateFilterDropdownProps) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const [showOptions, setShowOptions] = useState(false);

  useOnClickOutside(divRef, () => setShowOptions(false));

  const selectedOption = dateFilterOptions.find((opt) => opt.value === value);

  const handleSelect = (option: DateFilterOption) => {
    onSelect(option.value);
    setShowOptions(false);
  };

  return (
    <div className={classNames("relative", className)} ref={divRef}>
      <button
        type="button"
        onClick={() => setShowOptions(!showOptions)}
        className="flex items-center justify-between text-primary border border-primary h-[52px] w-[240px] rounded-md bg-white px-4 py-2 hover:bg-gray-50 transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <RxCaretDown
          className={classNames(
            "w-5 h-5 transition-transform duration-200 flex-shrink-0 ml-2",
            showOptions ? "rotate-180" : ""
          )}
        />
      </button>

      {showOptions && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
          {dateFilterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option)}
              className={classNames(
                "w-full px-4 py-2 text-left transition-colors",
                value === option.value
                  ? "bg-primary bg-opacity-10 text-white font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DateFilterDropdown;
