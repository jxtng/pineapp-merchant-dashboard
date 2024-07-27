import { useOnClickOutside } from '@/src/hooks/useClickoutside';
import { classNames } from '@/src/utils/function';
import { useEffect, useRef, useState } from 'react';
import { FaAngleDown } from 'react-icons/fa6';

type selectProp = {
  label?: string;
  name: string;
  shouldFloat?: boolean;
  placeholder?: string;
  variant?: 'plain' | 'coloured';
  labelVariant?: 'plain' | 'coloured';
  size?: 'sm' | 'md' | 'lg';
  options: Record<string, any>[];
  [anyOtherProp: string]: any;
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
  ...props
}: selectProp) => {
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [dropDownWidth, setDropDownWidth] = useState<number | undefined>(0);

  useOnClickOutside(dropdownRef, () => {
    setShowOptions(false);
  });
  const handleClick = () => {
    setShowOptions(!showOptions);
  };
  const handleOptionClick = (option: Record<string, any>) => {
    setShowOptions(false);
    onSelect(option);
  };
  useEffect(() => {
    setDropDownWidth(divRef.current?.offsetWidth);
  }, []);

  return (
    <div
      ref={divRef}
      className="relative flex-1 w-full space-y-2 text-Neutral-Ink"
    >
      {label && (
        <small
          className={classNames(
            "text-[12px] leading-[18px] lg:text-[15px] lg:leading-[22.4px]",
            // size === "sm"
            //   ? "text-[12px] leading-[18px]"
            //   : size === "md"
            //   ? "text-sm"
            //   : "text-[15px] leading-[22.4px]",
            labelVariant === "coloured" ? "text-green " : "text-text-black"
          )}
        >
          {label} {props.required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}
      <button
        className={classNames(
          variant === "coloured"
            ? " bg-input-green "
            : "border-gray ",
          "relative border-[1px] h-[3rem] lg:h-[3.5rem] rounded-[4px] w-full text-gray p-2 outline-none text-left"
        )}
        onClick={handleClick}
        type="button"
        name={name}
      >
        {value?.label ? (
          <span className="text-[#333333]">{value?.label}</span>
        ) : (
          <span>{placeholder ?? `Select ${name}`}</span>
        )}
        <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[#10375C]" />
      </button>
      {props?.error && <small className="text-red-400">{props?.error}</small>}
      {showOptions && (
        <div
          className="absolute top-full bg-white rounded-lg shadow-lg border border-gray mr-8 whitespace-nowrap z-50"
          ref={dropdownRef}
          style={{ minWidth: `${dropDownWidth}px` }}
        >
          {options?.map((option, index) =>
            option.label === value?.label ? (
              []
            ) : (
              <div
                key={index}
                className="px-4 py-2 cursor-pointer text-sm last:border-0 text-[#10375C] border-b border-[#10375C] "
                onClick={() => handleOptionClick(option)}
              >
                {option.label}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
