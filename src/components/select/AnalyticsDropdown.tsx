"use client";
import { classNames } from "@/src/utils/function";
import { useRef, useState, useEffect } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { FaPlus, FaTimes } from "react-icons/fa";
import Spinner from "../spinner";

type AnalyticsDropdownProps = {
  label?: string;
  name: string;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  defaultOptions: string[];
  onSelect: (option: string) => void;
  onRemove?: () => void;
  value?: string;
  buttonClasses?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  storageKey: string;
  excludeValues?: string[];
  showRemoveButton?: boolean;
};

const AnalyticsDropdown = ({
  defaultOptions,
  label,
  name,
  placeholder,
  variant,
  labelVariant,
  onSelect,
  onRemove,
  value,
  buttonClasses,
  error,
  required,
  storageKey,
  excludeValues = [],
  showRemoveButton = false,
  ...props
}: AnalyticsDropdownProps) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [customOptions, setCustomOptions] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  // Load custom options from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setCustomOptions(JSON.parse(saved));
      } catch (error) {
        console.error("Error loading custom options:", error);
      }
    }
  }, [storageKey]);

  // Save custom options to localStorage whenever they change
  useEffect(() => {
    if (customOptions.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(customOptions));
    }
  }, [customOptions, storageKey]);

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

  // Get all available options (default + custom) excluding already selected values
  const getAllOptions = () => {
    const allOptions = [...defaultOptions, ...customOptions];
    return allOptions.filter((option) => !excludeValues.includes(option));
  };

  // Filter options based on search term
  const getFilteredOptions = () => {
    const allOptions = getAllOptions();
    if (!searchTerm) return allOptions;

    return allOptions.filter((option) =>
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Handle option selection
  const handleOptionClick = (option: string) => {
    onSelect(option);
    setShowOptions(false);
    setSearchTerm("");
  };

  // Handle adding a new option
  const handleAddNewClick = async () => {
    if (searchTerm.trim()) {
      setIsCreating(true);
      const newOption = searchTerm.trim();

      // Add to custom options if not already present
      if (!getAllOptions().includes(newOption)) {
        setCustomOptions((prev) => [...prev, newOption]);
      }

      // Select the new option
      onSelect(newOption);
      setSearchTerm("");
      setShowOptions(false);
      setIsCreating(false);
    }
  };

  const filteredOptions = getFilteredOptions();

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

      <div className="flex items-center gap-2">
        {/* Select button */}
        <button
          className={classNames(
            "relative border rounded-[10px] w-full outline-none px-4 flex items-center gap-2 font-light py-2.5 h-[65px]",
            variant === "coloured"
              ? "bg-primary/5 border-primary"
              : "border-gray-400 border-opacity-30",
            value
              ? "text-neutral-800"
              : variant === "coloured"
                ? "text-primary"
                : "text-gray-600",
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
              <Spinner size="w-4 h-4" containerClass="w-auto mr-2" /> Adding...
            </span>
          ) : (
            <span className="text-left lg:text-[14px] sm:text-[12px]">
              {value || placeholder || `Select ${name}`}
            </span>
          )}
          <RxCaretDown
            className={classNames(
              "text-xl transition-transform transform ml-auto",
              variant === "coloured" ? "text-primary" : "text-gray-600",
              showOptions ? "rotate-180" : ""
            )}
          />
        </button>

        {/* Remove button */}
        {showRemoveButton && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-red-600 hover:text-red-800 p-2"
            title="Remove this item"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {error && <small className="text-[#DD2E44]">{error}</small>}

      {/* Options dropdown */}
      {showOptions && (
        <div
          className="absolute top-full right-0 mt-1 w-full bg-white rounded-lg shadow-lg z-50 overflow-auto max-h-80 border border-gray-400/20 no-scrollbar animate-in fade-in"
          ref={dropdownRef}
        >
          {/* Search input */}
          <div className="p-2 border-b border-gray-400/20">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="searchterm"
              placeholder={`Add new or search ${name.toLowerCase()}...`}
              className="py-2 px-2.5 border rounded-md w-full block border-gray-400 outline-none focus:border-neutral-800"
            />
          </div>

          {/* Options list */}
          <div className="max-h-60 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <>
                <div className="px-4 py-2.5 text-gray-500">
                  No matching options found. Type to add a new one.
                </div>
                {searchTerm.trim() && (
                  <button
                    type="button"
                    onClick={handleAddNewClick}
                    disabled={isCreating}
                    className="w-full flex items-center px-4 py-3 text-left border-t border-gray-400/20 hover:bg-primary/10 transition-colors"
                  >
                    {isCreating ? (
                      <div className="mr-2 flex items-center justify-center">
                        <Spinner size="w-4 h-4" color="text-primary" />
                      </div>
                    ) : (
                      <FaPlus className="mr-2 text-primary" size={12} />
                    )}
                    <span className="text-primary">
                      Add "{searchTerm.trim()}"
                    </span>
                  </button>
                )}
              </>
            ) : (
              <>
                {filteredOptions.map((option, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleOptionClick(option)}
                    className="w-full px-4 py-3 text-left hover:bg-primary/10 transition-colors border-b border-gray-400/10 last:border-b-0"
                  >
                    <span className="text-neutral-800">{option}</span>
                    {customOptions.includes(option) && (
                      <span className="ml-2 text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                        Custom
                      </span>
                    )}
                  </button>
                ))}
                {searchTerm.trim() &&
                  !filteredOptions.some(
                    (option) =>
                      option.toLowerCase() === searchTerm.toLowerCase()
                  ) && (
                    <button
                      type="button"
                      onClick={handleAddNewClick}
                      disabled={isCreating}
                      className="w-full flex items-center px-4 py-3 text-left border-t border-gray-400/20 hover:bg-primary/10 transition-colors"
                    >
                      {isCreating ? (
                        <div className="mr-2 flex items-center justify-center">
                          <Spinner size="w-4 h-4" color="text-primary" />
                        </div>
                      ) : (
                        <FaPlus className="mr-2 text-primary" size={12} />
                      )}
                      <span className="text-primary">
                        Add "{searchTerm.trim()}"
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

export default AnalyticsDropdown;
