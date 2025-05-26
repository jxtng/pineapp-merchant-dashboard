"use client";
import { classNames } from "@/src/utils/function";
import { useRef, useState, useEffect } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { FaPlus } from "react-icons/fa";
import Spinner from "../spinner";

type SelectWithAddNewProps = {
  label?: string;
  name: string;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  options: Record<string, any>[];
  onSelect: (option: any) => void;
  onAddNew: (value: string) => void;
  isLoading?: boolean;
  isCreating?: boolean;
  value?: string;
  buttonClasses?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
};

const SelectWithAddNew = ({
  options,
  label,
  name,
  placeholder,
  variant,
  labelVariant,
  onSelect,
  onAddNew,
  isLoading,
  isCreating,
  value,
  buttonClasses,
  error,
  required,
  ...props
}: SelectWithAddNewProps) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState(options);
  const [selected, setSelected] = useState<string | undefined>(
    value ? options?.find((option) => option.value === value)?.label : undefined
  );
  // Close dropdown when clicking outside
  useOnClickOutside([divRef, dropdownRef] as any, () => {
    setShowOptions(false);
  });

  const handleClick = () => {
    setShowOptions(!showOptions);
    // Focus on the search input if opening the dropdown
    if (!showOptions) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
    }
  };

  // Handle option selection
  const handleOptionClick = (option: any) => {
    setSelected(option.label);
    setShowOptions(false);
    setSearchTerm("");
    onSelect(option);
  };

  // Handle adding a new option
  const handleAddNewClick = () => {
    if (searchTerm.trim()) {
      onAddNew(searchTerm.trim());
      setSearchTerm("");
    }
  };

  // Effect to filter options based on search term
  useEffect(() => {
    if (!options) return;

    if (searchTerm) {
      const filteredOptions = options.filter((option) =>
        option.label?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setData(filteredOptions);
    } else {
      setData(options);
    }
  }, [searchTerm, options]);

  // Update selected when value changes externally
  useEffect(() => {
    if (value && options) {
      const selectedOption = options.find((option) => option.value === value);
      setSelected(selectedOption?.label);
    } else if (value === "") {
      setSelected(undefined);
    }
  }, [value, options]);

  return (
    <div ref={divRef} className="relative flex-1 space-y-2.5">
      {/* Label */}
      {label && (
        <small
          className={classNames(
            "font-medium text-base whitespace-nowrap",
            labelVariant === "coloured" ? "text-primary" : "text-neutral-800"
          )}
        >
          {label} {required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}
      {/* Select button */}
      <button
        className={classNames(
          "relative border rounded-[10px] w-full outline-none px-4 flex items-center gap-2 font-light py-2.5",
          variant === "coloured"
            ? "bg-primary/5 border-primary"
            : "border-gray",
          selected
            ? "text-neutral-800"
            : variant === "coloured"
            ? "text-primary"
            : "text-gray",
          isCreating ? "bg-gray-50" : "",
          buttonClasses
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={props.disabled || isCreating}
      >
        {isCreating ? (
          <span className="flex items-center text-gray-500">
            <Spinner size="w-4 h-4" containerClass="w-auto mr-2" /> Creating...
          </span>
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
      {error && <small className="text-[#DD2E44]">{error}</small>}{" "}
      {/* Options dropdown */}
      {showOptions && (
        <div
          className="absolute top-full right-0 mt-1 w-full bg-white rounded-lg shadow-lg z-50 overflow-auto max-h-80 border border-gray/20 no-scrollbar animate-fadeIn"
          ref={dropdownRef}
        >
          {/* Search input */}
          <div className="p-2 border-b border-gray/20">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="searchterm"
              placeholder="Add new or search subcategory..."
              className="py-2 px-2.5 border rounded-md w-full block border-gray outline-none focus:border-neutral-800"
            />
          </div>
          {/* Options list */}{" "}
          <div className="max-h-60 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 flex flex-col items-center justify-center space-y-2">
                <Spinner size="w-6 h-6" containerClass="h-auto" />
                <p className="text-sm text-gray-500">
                  Loading subcategories...
                </p>
              </div>
            ) : data?.length === 0 ? (
              <>
                <div className="px-4 py-2.5 text-gray-500">
                  No matching options found. Type to add a new one.
                </div>
                {searchTerm.trim() && (
                  <button
                    type="button"
                    onClick={handleAddNewClick}
                    disabled={isCreating}
                    className="w-full flex items-center px-4 py-3 text-left border-t border-gray/20 hover:bg-primary/10 transition-colors"
                  >
                    {isCreating ? (
                      <div className="mr-2 flex items-center justify-center">
                        <Spinner size="w-4 h-4" color="text-primary" />
                      </div>
                    ) : (
                      <FaPlus className="mr-2 text-primary" />
                    )}
                    <span>
                      {isCreating ? "Creating..." : "Add new:"}{" "}
                      <span className="font-medium">{searchTerm}</span>
                    </span>
                  </button>
                )}
              </>
            ) : (
              <>
                {data?.map((option, index) => (
                  <div
                    key={index}
                    className="px-4 py-2.5 cursor-pointer text-base last:border-0 text-neutral-800/80 border-b border-gray/20 hover:bg-gray/30 transition-colors truncate"
                    onClick={() => handleOptionClick(option)}
                  >
                    {String(option.label).charAt(0).toUpperCase() +
                      String(option.label).slice(1).toLowerCase()}
                  </div>
                ))}
                {/* If typed text doesn't match any option exactly, show "Add new" button */}
                {searchTerm.trim() &&
                  !data.some(
                    (option) =>
                      option.label.toLowerCase() === searchTerm.toLowerCase()
                  ) && (
                    <button
                      onClick={handleAddNewClick}
                      disabled={isCreating}
                      className="w-full flex items-center px-4 py-3 text-left border-t border-gray/20 hover:bg-primary/10 transition-colors"
                    >
                      {isCreating ? (
                        <div className="mr-2 flex items-center justify-center">
                          <Spinner size="w-4 h-4" color="text-primary" />
                        </div>
                      ) : (
                        <FaPlus className="mr-2 text-primary" />
                      )}
                      <span>
                        {isCreating ? "Creating..." : "Add new:"}{" "}
                        <span className="font-medium">{searchTerm}</span>
                      </span>
                    </button>
                  )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectWithAddNew;
