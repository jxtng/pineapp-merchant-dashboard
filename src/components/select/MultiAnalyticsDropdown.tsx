"use client";
import { classNames } from "@/src/utils/function";
import { useRef, useState, useEffect } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { FaPlus, FaTimes } from "react-icons/fa";
import Spinner from "../spinner";

type MultiAnalyticsDropdownProps = {
  label?: string;
  name?: string;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  defaultOptions: string[];
  values: string[];
  onChange: (values: string[]) => void;
  buttonClasses?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  storageKey: string;
};

const MultiAnalyticsDropdown = ({
  defaultOptions,
  label,
  name,
  placeholder = "Select options",
  values = [],
  onChange,
  error,
  required,
  storageKey,
  ...props
}: MultiAnalyticsDropdownProps) => {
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
  }, [customOptions, storageKey]); // Close dropdown when clicking outside - more robust implementation
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showOptions) {
        // Only check if the dropdown is open
        const clickedElement = event.target as Node;
        if (
          divRef.current &&
          !divRef.current.contains(clickedElement) &&
          dropdownRef.current &&
          !dropdownRef.current.contains(clickedElement)
        ) {
          setShowOptions(false);
          setSearchTerm(""); // Clear search term when closing
        }
      }
    };

    // Use capture phase to ensure we catch all clicks
    document.addEventListener("mousedown", handleClickOutside, true);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside, true);
    };
  }, [showOptions]);

  const handleClick = () => {
    setShowOptions(!showOptions);
    if (!showOptions) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
    }
  };
  // Get all available options (default + custom) excluding already selected values
  const getAllOptions = () => {
    // Ensure we have unique options
    const uniqueOptions = Array.from(
      new Set([...defaultOptions, ...customOptions])
    );
    return uniqueOptions.filter(
      (option) => !values.includes(option) && option !== ""
    );
  };

  // Filter options based on search term
  const getFilteredOptions = () => {
    const allOptions = getAllOptions();
    if (!searchTerm) return allOptions;

    return allOptions.filter((option) =>
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const handleSelectOption = (option: string) => {
    if (!values.includes(option)) {
      onChange([...values, option]);
    }
    setSearchTerm("");
    setShowOptions(false);
  };

  const handleRemoveOption = (optionToRemove: string) => {
    onChange(values.filter((option) => option !== optionToRemove));
  };
  const handleCreateNew = async () => {
    if (!searchTerm.trim()) return;

    const newOption = searchTerm.trim();

    // Check if it already exists
    if ([...defaultOptions, ...customOptions].includes(newOption)) {
      // If it exists but isn't selected, add it to selected values
      if (!values.includes(newOption)) {
        onChange([...values, newOption]);
      }
      setSearchTerm("");
      setShowOptions(false);
      return;
    }

    setIsCreating(true);

    try {
      // Add to custom options
      const updatedCustomOptions = [...customOptions, newOption];
      setCustomOptions(updatedCustomOptions);

      // Save to localStorage (all custom options for this dropdown)
      localStorage.setItem(storageKey, JSON.stringify(updatedCustomOptions));

      // Add to selected values
      onChange([...values, newOption]);

      setSearchTerm("");
      setShowOptions(false);
    } catch (error) {
      console.error("Error creating new option:", error);
    } finally {
      setIsCreating(false);
    }
  };

  const filteredOptions = getFilteredOptions();
  const showCreateOption =
    searchTerm &&
    !filteredOptions.some(
      (option) => option.toLowerCase() === searchTerm.toLowerCase()
    );

  return (
    <div className="w-full" ref={divRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-600 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {/* Selected items display */}{" "}
        {values.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {values.map((value, index) => (
              <div
                key={index}
                className="inline-flex items-center bg-primary text-white font-medium text-sm px-3 py-1.5 rounded-full"
              >
                <span className="mr-2">{value}</span>{" "}
                <button
                  type="button"
                  onClick={() => handleRemoveOption(value)}
                  className="text-white hover:text-gray-100 transition-colors"
                  title={`Remove ${value}`}
                  aria-label={`Remove ${value}`}
                >
                  <FaTimes className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}{" "}
        {/* Dropdown trigger */}{" "}
        <button
          type="button"
          onClick={handleClick}
          className={classNames(
            "w-full h-[65px] flex items-center justify-between px-4 py-2 border border-gray-300 rounded-[10px] bg-white text-left transition-colors",
            showOptions
              ? "border-primary ring-1 ring-primary"
              : "hover:border-gray-400",
            error ? "border-red-500" : ""
          )}
        >
          <span
            className={classNames(
              values.length === 0 ? "text-gray-400" : "text-gray-700",
              "truncate"
            )}
          >
            {values.length === 0
              ? placeholder
              : values.length > 1
              ? `${values.length} selected`
              : values[0]}
          </span>
          <RxCaretDown
            className={classNames(
              "w-5 h-5 transition-transform duration-200 flex-shrink-0 ml-2",
              showOptions ? "rotate-180" : ""
            )}
          />
        </button>
        {/* Dropdown menu */}
        {showOptions && (
          <div
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-[10px] shadow-lg z-50 max-h-60 overflow-hidden"
          >
            {/* Search input */}
            <div className="p-3 border-b border-gray-200">
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search or type to add new..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              />
            </div>

            {/* Options list */}
            <div className="max-h-40 overflow-y-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => {
                  const isCustom = customOptions.includes(option);

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSelectOption(option)}
                      className="w-full px-4 py-2 text-left hover:bg-primary hover:bg-opacity-10 transition-colors flex items-center justify-between"
                    >
                      <span className="text-gray-700">{option}</span>
                      {isCustom && (
                        <span className="text-xs text-primary bg-primary bg-opacity-10 px-2 py-1 rounded">
                          Custom
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-2 text-gray-500 text-sm">
                  No options found
                </div>
              )}

              {/* Create new option */}
              {showCreateOption && (
                <button
                  type="button"
                  onClick={handleCreateNew}
                  disabled={isCreating}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center border-t border-gray-200"
                >
                  {" "}
                  {isCreating ? (
                    <>
                      <Spinner size="w-4 h-4" containerClass="mr-2" />
                      <span className="text-gray-600">Adding...</span>
                    </>
                  ) : (
                    <>
                      <FaPlus className="w-3 h-3 mr-2 text-primary" />
                      <span className="text-primary font-medium">
                        Add "{searchTerm}"
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default MultiAnalyticsDropdown;
