"use client";
import { classNames } from "@/lib/utils";
import { useRef, useState, useMemo } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/hooks/useClickoutside";
import { FaPlus } from "react-icons/fa";
import LegacySpinner from "../spinner";

interface OptionBase {
  label: string;
  value: string;
  render: (option: OptionBase) => React.ReactNode;
}

type SelectWithAddNewProps<TOption extends OptionBase> = {
  label?: string;
  name: string;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  options: TOption[];
  onSelect?: (option: TOption) => void;
  onAddNew: (value: string) => void;
  isLoading?: boolean;
  isCreating?: boolean;
  value?: string;
  buttonClasses?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
};

const SelectWithAddNew = <TOption extends OptionBase>({
  options,
  value: controlledValue,
  onSelect,
  label,
  name,
  placeholder,
  variant,
  labelVariant,
  onAddNew,
  isLoading,
  isCreating,
  buttonClasses,
  error,
  required,
  ...props
}: SelectWithAddNewProps<TOption>) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [_selectedOption, _setSelectedOption] = useState<TOption | null>(null);

  // handle controlled and uncontrolled inputs
  const controlledOptions = useMemo(
    () => options.find((option) => option.value === controlledValue),
    [controlledValue, options],
  );
  const selected = controlledOptions ?? _selectedOption;
  const setSelected = (option: TOption) => {
    _setSelectedOption(option);
    onSelect?.(option);
  };

  const handleCloseDropdown = () => {
    setShowOptions(false);
    setSearchTerm("");
  };

  // Close dropdown when clicking outside
  useOnClickOutside(divRef, () => {
    handleCloseDropdown();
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
  const handleOptionClick = (option: TOption) => {
    setSelected(option);
    handleCloseDropdown();
  };

  // Handle adding a new option
  const handleAddNewClick = () => {
    if (searchTerm.trim()) {
      onAddNew(searchTerm.trim());
      setSearchTerm("");
    }
  };

  const filteredOptions = searchTerm
    ? options.filter((option) =>
        option.label?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : options;

  return (
    <div ref={divRef} className="relative flex-1 space-y-2.5">
      {/* Label */}
      {label && (
        <small
          className={classNames(
            "text-base font-medium whitespace-nowrap",
            labelVariant === "coloured" ? "text-primary" : "text-neutral-800",
          )}
        >
          {label} {required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}
      {/* Select button */}
      <button
        className={classNames(
          "relative flex w-full items-center gap-2 rounded-[10px] border px-4 py-2.5 font-light outline-none",
          variant === "coloured"
            ? "border-primary bg-primary/5"
            : "border-gray-400",
          selected
            ? "text-neutral-800"
            : variant === "coloured"
              ? "text-primary"
              : "text-gray-400",
          isCreating ? "bg-gray-50" : "",
          buttonClasses,
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={props.disabled || isCreating}
      >
        {isCreating ? (
          <span className="flex items-center text-gray-500">
            <LegacySpinner size="w-4 h-4" containerClass="w-auto mr-2" />{" "}
            Creating...
          </span>
        ) : (
          <span>{selected?.label || placeholder || `Select ${name}`}</span>
        )}
        <RxCaretDown
          className={classNames(
            "ml-auto transform text-xl transition-transform",
            variant === "coloured" ? "text-primary" : "text-gray-400",
            showOptions ? "rotate-180" : "",
          )}
        />
      </button>
      {error && <small className="text-[#DD2E44]">{error}</small>}{" "}
      {/* Options dropdown */}
      {showOptions && (
        <div
          className="absolute top-full right-0 z-50 mt-1 no-scrollbar max-h-80 w-full animate-in overflow-auto rounded-lg border border-gray-400/20 bg-white shadow-lg fade-in"
          ref={dropdownRef}
        >
          {/* Search input */}
          <div className="border-b border-gray-400/20 p-2">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="searchterm"
              placeholder="Add new or search subcategory..."
              className="block w-full rounded-md border border-gray-400 px-2.5 py-2 outline-none focus:border-neutral-800"
            />
          </div>
          {/* Options list */}{" "}
          <div className="max-h-60 overflow-y-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center space-y-2 p-4">
                <LegacySpinner size="w-6 h-6" containerClass="h-auto" />
                <p className="text-sm text-gray-500">
                  Loading subcategories...
                </p>
              </div>
            ) : filteredOptions?.length === 0 ? (
              <>
                <div className="px-4 py-2.5 text-gray-500">
                  No matching options found. Type to add a new one.
                </div>
                {searchTerm.trim() && (
                  <button
                    type="button"
                    onClick={handleAddNewClick}
                    disabled={isCreating}
                    className="flex w-full items-center border-t border-gray-400/20 px-4 py-3 text-left transition-colors hover:bg-primary/10"
                  >
                    {isCreating ? (
                      <div className="mr-2 flex items-center justify-center">
                        <LegacySpinner size="w-4 h-4" color="text-primary" />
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
                {filteredOptions?.map((option, index) => (
                  <div
                    key={index}
                    className="cursor-pointer truncate border-b border-gray-400/20 px-4 py-2.5 text-base text-neutral-800/80 capitalize transition-colors last:border-0 hover:bg-gray-400/30"
                    onClick={() => handleOptionClick(option)}
                  >
                    {option?.render ? option.render(option) : option.label}
                  </div>
                ))}
                {/* If typed text doesn't match any option exactly, show "Add new" button */}
                {searchTerm.trim() &&
                  !filteredOptions.some(
                    (option) =>
                      option.label.toLowerCase() === searchTerm.toLowerCase(),
                  ) && (
                    <button
                      onClick={handleAddNewClick}
                      disabled={isCreating}
                      className="flex w-full items-center border-t border-gray-400/20 px-4 py-3 text-left transition-colors hover:bg-primary/10"
                    >
                      {isCreating ? (
                        <div className="mr-2 flex items-center justify-center">
                          <LegacySpinner size="w-4 h-4" color="text-primary" />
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
