"use client";
import { classNames } from "@/lib/utils";
import { useRef, useState, useEffect } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/hooks/useClickoutside";
import { FaPlus, FaTimes } from "react-icons/fa";
import LegacySpinner from "../spinner";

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
      new Set([...defaultOptions, ...customOptions]),
    );
    return uniqueOptions.filter(
      (option) => !values.includes(option) && option !== "",
    );
  };

  // Filter options based on search term
  const getFilteredOptions = () => {
    const allOptions = getAllOptions();
    if (!searchTerm) return allOptions;

    return allOptions.filter((option) =>
      option.toLowerCase().includes(searchTerm.toLowerCase()),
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
      (option) => option.toLowerCase() === searchTerm.toLowerCase(),
    );

  return (
    <div className="w-full" ref={divRef}>
      {label && (
        <label className="mb-2 block text-sm font-medium text-gray-600">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        {/* Selected items display */}{" "}
        {values.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {values.map((value, index) => (
              <div
                key={index}
                className="inline-flex items-center rounded-full bg-primary px-3 py-1.5 text-sm font-medium text-white"
              >
                <span className="mr-2">{value}</span>{" "}
                <button
                  type="button"
                  onClick={() => handleRemoveOption(value)}
                  className="text-white transition-colors hover:text-gray-100"
                  title={`Remove ${value}`}
                  aria-label={`Remove ${value}`}
                >
                  <FaTimes className="h-3 w-3" />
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
            "flex h-[65px] w-full items-center justify-between rounded-[10px] border border-gray-300 bg-white px-4 py-2 text-left transition-colors",
            showOptions
              ? "border-primary ring-1 ring-primary"
              : "hover:border-gray-400",
            error ? "border-red-500" : "",
          )}
        >
          <span
            className={classNames(
              values.length === 0 ? "text-gray-400" : "text-gray-700",
              "truncate",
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
              "ml-2 h-5 w-5 shrink-0 transition-transform duration-200",
              showOptions ? "rotate-180" : "",
            )}
          />
        </button>
        {/* Dropdown menu */}
        {showOptions && (
          <div
            ref={dropdownRef}
            className="absolute top-full right-0 left-0 z-50 mt-1 max-h-60 overflow-hidden rounded-[10px] border border-gray-200 bg-white shadow-lg"
          >
            {/* Search input */}
            <div className="border-b border-gray-200 p-3">
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search or type to add new..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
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
                      className="hover:bg-opacity-10 flex w-full items-center justify-between px-4 py-2 text-left transition-colors hover:bg-primary"
                    >
                      <span className="text-gray-700">{option}</span>
                      {isCustom && (
                        <span className="bg-opacity-10 rounded bg-primary px-2 py-1 text-xs text-primary">
                          Custom
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-2 text-sm text-gray-500">
                  No options found
                </div>
              )}

              {/* Create new option */}
              {showCreateOption && (
                <button
                  type="button"
                  onClick={handleCreateNew}
                  disabled={isCreating}
                  className="flex w-full items-center border-t border-gray-200 px-4 py-2 text-left transition-colors hover:bg-gray-50"
                >
                  {" "}
                  {isCreating ? (
                    <>
                      <LegacySpinner size="w-4 h-4" containerClass="mr-2" />
                      <span className="text-gray-600">Adding...</span>
                    </>
                  ) : (
                    <>
                      <FaPlus className="mr-2 h-3 w-3 text-primary" />
                      <span className="font-medium text-primary">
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
