"use client";
import { classNames } from "@/src/utils/function";
import { useRef, useState, useMemo } from "react";
import { RxCaretDown } from "react-icons/rx";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { FaPlus } from "react-icons/fa";
import Spinner from "../spinner";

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
    [controlledValue, options]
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
        option.label?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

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
            : "border-gray-400",
          selected
            ? "text-neutral-800"
            : variant === "coloured"
              ? "text-primary"
              : "text-gray-400",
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
          <span>{selected?.label || placeholder || `Select ${name}`}</span>
        )}
        <RxCaretDown
          className={classNames(
            "text-xl transition-transform transform ml-auto",
            variant === "coloured" ? "text-primary" : "text-gray-400",
            showOptions ? "rotate-180" : ""
          )}
        />
      </button>
      {error && <small className="text-[#DD2E44]">{error}</small>}{" "}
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
              placeholder="Add new or search subcategory..."
              className="py-2 px-2.5 border rounded-md w-full block border-gray-400 outline-none focus:border-neutral-800"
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
                    className="w-full flex items-center px-4 py-3 text-left border-t border-gray-400/20 hover:bg-primary/10 transition-colors"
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
                {filteredOptions?.map((option, index) => (
                  <div
                    key={index}
                    className="px-4 py-2.5 capitalize cursor-pointer text-base last:border-0 text-neutral-800/80 border-b border-gray-400/20 hover:bg-gray-400/30 transition-colors truncate"
                    onClick={() => handleOptionClick(option)}
                  >
                    {option?.render ? option.render(option) : option.label}
                  </div>
                ))}
                {/* If typed text doesn't match any option exactly, show "Add new" button */}
                {searchTerm.trim() &&
                  !filteredOptions.some(
                    (option) =>
                      option.label.toLowerCase() === searchTerm.toLowerCase()
                  ) && (
                    <button
                      onClick={handleAddNewClick}
                      disabled={isCreating}
                      className="w-full flex items-center px-4 py-3 text-left border-t border-gray-400/20 hover:bg-primary/10 transition-colors"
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
