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
  ...props
}: selectProp) => {
  // State hooks
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState<string>("");
  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState(options);

  // Handle click outside dropdown
  useOnClickOutside(dropdownRef, (event) => {
    if (divRef.current && !divRef.current.contains(event.target as Node)) {
      setShowOptions(false);
    }
  });

  // Handle button click to toggle options
  const handleClick = () => {
    setShowOptions((prev) => !prev);
  };

  // Handle option click
  const handleOptionClick = (option: Record<string, any>) => {
    setShowOptions(false);
    setSelected(option.label);
    if (onSelect) {
      onSelect(option);
    }
  };

  // Effect to set selected value
  useEffect(() => {
    if (value) {
      if (typeof value === "string") {
        const selectedOption =
          options.find((option) => option.label === value) ||
          options.find((option) => option.value === value) ||
          {};
        setSelected(selectedOption.label);
      } else {
        const selectedOption =
          options.find((option) => option.value === value.value) || {};
        setSelected(selectedOption.label);
      }
    }
  }, [value, options]);

  // Effect to filter options based on search term
  useEffect(() => {
    if (searchTerm) {
      const newOptions =
        options.filter((option) =>
          option.label.toLowerCase().includes(searchTerm)
        ) || [];
      setData(newOptions);
    } else {
      setData(options);
    }
  }, [searchTerm, options]);

  return (
    <div ref={divRef} className="relative flex-1 space-y-4">
      {/* Label */}
      {label && (
        <small
          className={classNames(
            "font-medium text-base whitespace-nowrap",
            labelVariant === "coloured" ? "text-green" : "text-text-black"
          )}
        >
          {label} {props.required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}

      {/* Select button */}
      <button
        className={classNames(
          "relative border rounded-[10px] w-full outline-none px-4 flex items-center gap-2 font-light",
          variant === "coloured"
            ? "bg-white border-gray py-4"
            : "border-mid-green py-2.5",
          selected
            ? "text-black"
            : variant === "coloured"
            ? "text-gray"
            : "text-mid-green",
          buttonClasses
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={props.disabled}
      >
        {props?.icon && <Image src={filterIcon} alt="filter" />}

        <span>{(selected || placeholder) ?? `Select ${name}`}</span>

        <RxCaretDown
          className={classNames(
            "text-xl transition-transform transform ml-auto",
            variant === "coloured" ? "text-gray" : "text-mid-green",
            showOptions ? "rotate-180" : ""
          )}
        />
      </button>

      {props?.error && <small className="text-red-400">{props?.error}</small>}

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
              className="py-2 px-2.5 border rounded-md w-[95%] block mx-auto border-gray my-2 outline-none focus:border-black"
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
          {isLoading ? (
            <Spinner />
          ) : (
            data?.map((option, index) =>
              option.label === value?.label ? (
                []
              ) : (
                <div
                  key={index}
                  className="px-4 py-2.5 overflow-auto cursor-pointer text-base last:border-0 text-black/80 border-b border-gray/20 hover:bg-gray/30 transition-colors truncate capitalize"
                  onClick={() => handleOptionClick(option)}
                  style={{ maxWidth: "100%" }}
                >
                  {String(option.label).toLowerCase()}
                </div>
              )
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
