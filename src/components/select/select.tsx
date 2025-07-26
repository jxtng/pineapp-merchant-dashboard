"use client";
import filterIcon from "@/assets/dashboardIcons/filter.svg";
import { useOnClickOutside } from "@/hooks/useClickoutside";
import { classNames } from "@/lib/utils";
import Image from "next/image";
import {
  Dispatch,
  SetStateAction,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RxCaretDown } from "react-icons/rx";
import LegacySpinner from "../spinner";

interface OptionBase {
  label: React.ReactNode;
  value: string;
  render?: (option: OptionBase) => React.ReactNode;
  _id?: unknown;
}

interface SelectProp<TOption extends OptionBase, IsMulti extends boolean> {
  options: TOption[];
  name: string;
  label?: React.ReactNode;
  value?: TOption["value"] | TOption["value"][];
  defaultValue?: TOption["value"] | TOption["value"][];
  searchable?: boolean;
  placeholder?: string;
  variant?: "plain" | "coloured";
  labelVariant?: "plain" | "coloured";
  buttonClasses?: string;
  mainClasses?: string;
  searchPlaceholder?: string;
  LabelFormatter?: React.FC<{ options: TOption[]; selectedOptions: TOption[] }>;
  required?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  icon?: boolean;
  error?: string;
  apiSearch?: boolean;
  apiSearchTerm?: string;
  setApiSearchTerm?: Dispatch<SetStateAction<string>>;

  isMulti?: IsMulti;
  onSelect?: IsMulti extends true
    ? (options: TOption[]) => void
    : (option: TOption) => void;
}

const Select = <TOption extends OptionBase, IsMulti extends boolean = false>({
  options,
  label,
  name,
  value: controlledValue,
  defaultValue = [],
  placeholder: defaultPlaceholder,
  variant,
  labelVariant,
  onSelect,
  searchable,
  apiSearch,
  apiSearchTerm,
  setApiSearchTerm,
  isLoading,
  buttonClasses,
  mainClasses,
  searchPlaceholder,
  isMulti,
  LabelFormatter,
  disabled,
  error,
  ...props
}: SelectProp<TOption, IsMulti>) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [_selectedOptions, _setSelectedOptions] = useState<TOption[]>(() =>
    options.filter((option) =>
      (Array.isArray(defaultValue) ? defaultValue : [defaultValue]).includes(
        option.value,
      ),
    ),
  );

  // To prevent the dropdown content from moving off the screen
  useEffect(
    function adjustDropdownBoundary() {
      const dropdownElement = dropdownRef.current;
      const triggerElement = divRef.current?.querySelector<HTMLButtonElement>(
        "button[data-select-trigger]",
      );
      if (!dropdownElement || !showOptions || !triggerElement) return;

      const dropdownWidth = dropdownElement.offsetWidth;
      const triggerWidth = triggerElement.offsetWidth;
      const triggerHeight = triggerElement.offsetHeight;
      const windowWidth = document.documentElement.clientWidth;
      const windowHeight = document.documentElement.clientHeight;

      // Default styles
      dropdownElement.style.left = `${(triggerWidth - dropdownWidth) / 2}px`;

      const { top, left, bottom, right } =
        dropdownElement.getBoundingClientRect();

      if (right > windowWidth) {
        console.log(right, windowWidth);
        dropdownElement.style.left = "";
        dropdownElement.style.right = "0px";
      }

      if (left < 0) {
        dropdownElement.style.right = "";
        dropdownElement.style.left = `${
          (triggerWidth - dropdownWidth) / 2 - left + 5
        }px`;
      }

      if (bottom > windowHeight) {
        dropdownElement.style.top = "";
        dropdownElement.style.bottom = `${triggerHeight + 5}px`;
      }

      if (top < 0) {
        dropdownElement.style.bottom = "";
        dropdownElement.style.top = `${triggerHeight + 5}px`;
      }
    },
    [showOptions],
  );

  const controlledOptions = useMemo(
    () =>
      options.filter((option) =>
        (Array.isArray(controlledValue)
          ? controlledValue
          : [controlledValue]
        ).includes(option.value),
      ),
    [controlledValue, options],
  );

  // Supporting controlled values
  const selectedOptions = controlledValue
    ? controlledOptions
    : _selectedOptions;

  const setSelectedOptions = (options: TOption[]) => {
    _setSelectedOptions(options);
    onSelect?.((isMulti ? options : options[0]) as TOption & TOption[]);
  };

  const formattedLabel = LabelFormatter && (
    <LabelFormatter selectedOptions={selectedOptions} options={options} />
  );
  const placeholder = defaultPlaceholder || `Select ${name}`;

  // Handle click outside dropdown
  useOnClickOutside(dropdownRef, (event) => {
    if (divRef.current && !divRef.current.contains(event.target as Node)) {
      setShowOptions(false);
    }
  });

  // Option actions
  const handleDeselectOption = (deselectedOption: TOption) => {
    const newSelectedOptions = selectedOptions.filter(
      (option) => option.value !== deselectedOption.value,
    );
    setSelectedOptions(newSelectedOptions);
  };

  // Handle option click
  const handleSelectOption = (selectedOption: TOption) => {
    if (isMulti === false) {
      // This deselectes an option if already selected else it selects the option if NOT already selected
      const newSelectedOptions = selectedOptions.filter(
        (option) => option.value !== selectedOption.value,
      );
      const wasOptionRemoved =
        newSelectedOptions.length !== selectedOptions.length;

      if (!wasOptionRemoved) {
        newSelectedOptions.push(selectedOption);
      }

      setSelectedOptions(newSelectedOptions);
    } else {
      setSelectedOptions([selectedOption]);
    }

    setShowOptions(false);
  };

  // Handle button click to toggle options
  const handleClick = () => {
    setShowOptions((prev) => !prev);
  };

  const filteredOptions = options.filter((option) => {
    if (!searchTerm) return true;

    const stringLabel = typeof option.label === "string" ? option.label : "";
    const search = searchTerm.toLowerCase();

    return (
      stringLabel.toLowerCase().includes(search) ||
      option.value.toLowerCase().includes(search)
    );
  });

  return (
    <div ref={divRef} className="relative flex-1 space-y-2.5">
      {/* Label */}
      {label && (
        <small
          className={classNames(
            "text-base font-medium whitespace-nowrap",
            labelVariant === "coloured"
              ? "text-green"
              : "text-text-neutral-800",
          )}
        >
          {label} {props.required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}
      {/* Select button */}
      <button
        className={classNames(
          "relative flex w-full items-center gap-2 rounded-[10px] border px-4 py-2.5 font-light outline-none disabled:cursor-not-allowed disabled:opacity-50",
          variant === "coloured"
            ? "border-primary bg-primary/5"
            : "border-gray-400",
          selectedOptions.length > 0
            ? "text-neutral-800"
            : variant === "coloured"
              ? "text-primary"
              : "text-gray-400",
          buttonClasses,
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={disabled}
        data-select-trigger
      >
        {props?.icon && <Image src={filterIcon} alt="filter" />}
        {selectedOptions.length === 0 && <span>{placeholder}</span>}

        {selectedOptions.length > 0 &&
          (isMulti
            ? formattedLabel || (
                <span className="sr-only">
                  {selectedOptions.length} items selected
                </span>
              )
            : formattedLabel ||
              selectedOptions[0].label ||
              selectedOptions[0].value ||
              placeholder)}

        <RxCaretDown
          className={classNames(
            "ml-auto transform text-xl transition-transform",
            variant === "coloured" ? "text-primary" : "text-gray-400",
            showOptions ? "rotate-180" : "",
          )}
        />
      </button>

      {/* Display selected items as tags for multi-select */}
      {isMulti && (
        <div className="flex flex-wrap gap-2">
          {selectedOptions.map((option, index) => (
            <div
              key={index}
              className="flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-neutral-800"
            >
              <span>{option.label || option.value}</span>
              <button
                type="button"
                className="ml-1 text-neutral-800 hover:text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeselectOption(option);
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {error && <small className="text-[#DD2E44]">{error}</small>}

      {/* Options dropdown */}
      {showOptions && (
        <div
          className="absolute z-50 mt-1 no-scrollbar max-h-80 w-full overflow-auto rounded-lg border border-gray-400/20 bg-white shadow-lg"
          data-select-content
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
              className="mx-auto my-2 block w-[95%] rounded-md border border-gray-400 px-2.5 py-2 outline-none focus:border-neutral-800"
            />
          )}

          {apiSearch && (
            <input
              type="text"
              value={apiSearchTerm}
              onChange={(e) => setApiSearchTerm?.(e.target.value)}
              name="searchterm"
              placeholder={`Type to at least 3 letter to search list`}
              className="mx-auto my-2 block w-[90%] rounded border border-gray-400 px-2.5 py-2"
            />
          )}

          {/* Options list */}
          <div className="max-h-60 overflow-y-auto">
            {isLoading ? (
              <LegacySpinner />
            ) : filteredOptions.length === 0 ? (
              <div className="px-4 py-2.5 text-gray-500">
                No options available
              </div>
            ) : (
              filteredOptions.map((option, index) => (
                <div
                  key={index}
                  className="cursor-pointer truncate border-b border-gray-400/20 px-4 py-2.5 text-base text-neutral-800/80 capitalize transition-colors last:border-0 hover:bg-gray-400/30"
                  onClick={() => handleSelectOption(option)}
                >
                  {option.render ? option.render(option) : option.label}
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
