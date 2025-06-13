"use client";
import filterIcon from "@/src/assets/dashboardIcons/filter.svg";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { classNames } from "@/src/utils/function";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RxCaretDown } from "react-icons/rx";
import Spinner from "../spinner";

type selectProp = {
  label?: string;
  name: string;
  searchable?: boolean;
  shouldFloat?: boolean;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  size?: "sm" | "md" | "lg";
  options: Record<string, any>[];
  [anyOtherProp: string]: any;
  buttonClasses?: string;
  searchPlaceholder?: string;
  isMulti?: boolean;
};

const Select = ({
  options,
  label,
  name,
  value,
  placeholder,
  variant,
  size,
  labelVariant,
  onSelect,
  searchable,
  apiSearch,
  apiSearchTerm,
  setApiSearchTerm,
  isLoading,
  buttonClasses,
  searchPlaceholder,
  isMulti = false,
  ...props
}: selectProp) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState(options);
  const [selectedItems, setSelectedItems] = useState<Record<string, any>[]>([]);

  // For multi-select, handle array of values
  useEffect(() => {
    if (isMulti && Array.isArray(value)) {
      const selectedOptions =
        options?.filter(
          (option) =>
            value.includes(option.value) ||
            value.includes(option._id) ||
            (typeof option === "object" &&
              value.some((v: any) => v === option._id || v._id === option._id))
        ) || [];
      setSelectedItems(selectedOptions);
    }
  }, [value, options, isMulti]);
  // Get the selected option's label for single select
  const selectedOption =
    !isMulti &&
    options?.find((option) => option.value === value || option.label === value);
  const selected =
    !isMulti && selectedOption ? selectedOption.label || value : "";

  // Handle click outside dropdown
  useOnClickOutside(dropdownRef, (event) => {
    if (divRef.current && !divRef.current.contains(event.target as Node)) {
      setShowOptions(false);
    }
  });

  // Handle button click to toggle options
  const handleClick = () => {
    setShowOptions((prev) => !prev);
  }; // Handle option click
  const handleOptionClick = (option: Record<string, any>) => {
    if (isMulti) {
      // For multi-select, manage selectedItems and close dropdown after selection
      const alreadySelected = selectedItems.some(
        (item) => item.value === option.value || item._id === option._id
      );

      let newSelectedItems;
      if (alreadySelected) {
        // Remove if already selected
        newSelectedItems = selectedItems.filter(
          (item) => item.value !== option.value && item._id !== option._id
        );
      } else {
        // Add if not already selected
        newSelectedItems = [...selectedItems, option];
      }

      setSelectedItems(newSelectedItems);
      setShowOptions(false);

      if (onSelect) {
        onSelect(option);
      }
    } else {
      // For single select, close dropdown and select the option
      setShowOptions(false);
      if (onSelect) {
        onSelect(option);
      }
    }
  };

  // Effect to filter options based on search term
  useEffect(() => {
    if (searchTerm) {
      const newOptions =
        options?.filter((option) =>
          option.label?.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];
      setData(newOptions);
    } else {
      setData(options || []);
    }
  }, [searchTerm, options]);

  // Effect to update data when options change
  useEffect(() => {
    setData(options || []);
  }, [options]);

  return (
    <div ref={divRef} className="relative flex-1 space-y-2.5">
      {/* Label */}
      {label && (
        <small
          className={classNames(
            "font-medium text-base whitespace-nowrap",
            labelVariant === "coloured" ? "text-green" : "text-text-neutral-800"
          )}
        >
          {label} {props.required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}{" "}
      {/* Select button */}
      <button
        className={classNames(
          "relative border rounded-[10px] w-full outline-none px-4 flex items-center gap-2 font-light py-2.5 disabled:cursor-not-allowed disabled:opacity-50",
          variant === "coloured"
            ? "bg-primary/5 border-primary"
            : "border-gray",
          selected || selectedItems.length > 0
            ? "text-neutral-800"
            : variant === "coloured"
            ? "text-primary"
            : "text-gray",
          buttonClasses
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={props.disabled}
      >
        {props?.icon && <Image src={filterIcon} alt="filter" />}

        {isMulti ? (
          selectedItems.length === 0 ? (
            <span>{placeholder || `Select ${name}`}</span>
          ) : (
            <span className="sr-only">
              {selectedItems.length} items selected
            </span>
          )
        ) : (
          <span>{selected || placeholder || `Select ${name}`}</span>
        )}

        <RxCaretDown
          className={classNames(
            "text-xl transition-transform transform ml-auto",
            variant === "coloured" ? "text-primary" : "text-gray",
            showOptions ? "rotate-180" : ""
          )}
        />
      </button>
      {/* Display selected items as tags for multi-select */}
      {isMulti && selectedItems.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {selectedItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-neutral-800"
            >
              <span>{item.label || item.name}</span>
              <button
                type="button"
                className="ml-1 text-neutral-800 hover:text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  const newSelectedItems = selectedItems.filter(
                    (_, i) => i !== index
                  );
                  setSelectedItems(newSelectedItems);
                  // Notify parent component about the removal
                  if (onSelect) {
                    onSelect({
                      action: "remove",
                      item,
                      selectedItems: newSelectedItems,
                    });
                  }
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
      {props?.error && <small className="text-[#DD2E44]">{props?.error}</small>}
      {/* Options dropdown */}
      {showOptions && (
        <div
          className="absolute top-full right-0 mt-1 w-full bg-white rounded-lg shadow-lg z-50 overflow-auto max-h-80 border border-gray/20 no-scrollbar"
          ref={dropdownRef}
        >
          {/* Search input */}
          {searchable && (
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="searchterm"
              placeholder={searchPlaceholder ?? "Search list"}
              className="py-2 px-2.5 border rounded-md w-[95%] block mx-auto border-gray my-2 outline-none focus:border-neutral-800"
            />
          )}

          {apiSearch && (
            <input
              type="text"
              value={apiSearchTerm}
              onChange={(e) => setApiSearchTerm(e.target.value)}
              name="searchterm"
              placeholder={`Type to at least 3 letter to search list`}
              className="py-2 px-2.5 border rounded w-[90%] block mx-auto border-gray my-2"
            />
          )}

          {/* Options list */}
          <div className="max-h-60 overflow-y-auto">
            {isLoading ? (
              <Spinner />
            ) : data?.length === 0 ? (
              <div className="px-4 py-2.5 text-gray-500">
                No options available
              </div>
            ) : (
              data?.map((option, index) => (
                <div
                  key={index}
                  className="px-4 py-2.5 cursor-pointer text-base last:border-0 text-neutral-800/80 border-b border-gray/20 hover:bg-gray/30 transition-colors truncate"
                  onClick={() => handleOptionClick(option)}
                >
                  {String(option.label).charAt(0).toUpperCase() +
                    String(option.label).slice(1).toLowerCase()}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Select;
