'use client';

import filterIcon from '@/src/assets/dashboardIcons/filter.svg';
import { useOnClickOutside } from '@/src/hooks/useClickoutside';
import { classNames } from '@/src/utils/function';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FaAngleDown } from 'react-icons/fa6';
import Spinner from '../spinner';

type selectProp = {
  label?: string;
  name: string;
  searchable?: boolean;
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
  searchable,
  apiSearch,
  apiSearchTerm,
  setApiSearchTerm,
  isLoading,
  ...props
}: selectProp) => {
  const [selected, setSelected] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState(options);
  useOnClickOutside(dropdownRef, () => {
    setShowOptions(false);
  });
  const handleClick = () => {
    setShowOptions(!showOptions);
  };
  const handleOptionClick = (option: Record<string, any>) => {
    setShowOptions(false);
    setSelected(option.label);
    if (onSelect) {
      onSelect(option);
    }
  };

  useEffect(() => {
    if (value) {
      if (typeof value === 'string') {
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
    <div ref={divRef} className="relative flex-1 text-Neutral-Ink">
      {label && (
        <small
          className={classNames(
            'text-[12px] leading-[18px] lg:text-[15px] lg:leading-[22.4px]',
            labelVariant === 'coloured' ? 'text-green ' : 'text-text-black'
          )}
        >
          {label} {props.required && <sup className="text-[#DD2E44]">*</sup>}
        </small>
      )}
      <button
        className={classNames(
          variant === 'coloured' ? ' bg-input-green ' : 'border-gray ',
          'relative border-[1px] h-[3rem] lg:h-[3.5rem] rounded-[4px] w-full text-gray p-2 outline-none text-left flex items-center gap-2 pr-7'
        )}
        onClick={handleClick}
        type="button"
        name={name}
        disabled={props.disabled}
      >
        {props?.icon && <Image src={filterIcon} alt="filter" />}
        {selected ? (
          <span className="text-[#333333]">{selected}</span>
        ) : (
          <span>{placeholder ?? `Select ${name}`}</span>
        )}
        <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[#10375C]" />
      </button>
      {props?.error && <small className="text-red-400">{props?.error}</small>}
      {showOptions && (
        <div
          className="absolute top-full md:min-w-max w-full bg-white rounded-lg shadow-lg border border-gray mr-8 md:whitespace-nowrap z-50  overflow-auto max-h-[50vh]"
          ref={dropdownRef}
        >
          {searchable && (
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="searchterm"
              placeholder={`Type to search list`}
              className="py-2 px-2.5 border rounded w-[90%] block mx-auto border-gray my-2"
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
          {isLoading ? (
            <Spinner />
          ) : (
            data?.map((option, index) =>
              option.label === value?.label ? (
                []
              ) : (
                <div
                  key={index}
                  className="px-4 py-2 overflow-auto cursor-pointer text-sm last:border-0 text-[#10375C] border-b border-[#10375C] "
                  onClick={() => handleOptionClick(option)}
                >
                  {option.label}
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
