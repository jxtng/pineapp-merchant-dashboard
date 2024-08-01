import { useState } from 'react';
import Datepicker from 'react-tailwindcss-datepicker';
import filterIcon from '@/src/assets/dashboardIcons/filter.svg';
import { FaAngleDown } from 'react-icons/fa6';
import { classNames } from '@/src/utils/function';
import Image from 'next/image';

const DateRangePicker = ({ ...props }) => {
  const handleValueChange = (newValue: any) => {
    console.log('newValue:', newValue);
    props.setValue(newValue);
  };
  return (
    <div
      className={classNames(
        props?.variant === 'coloured' ? ' bg-input-green ' : 'border-gray ',
        'relative border-[1px] h-[3rem] lg:h-[3.5rem] rounded-[4px] w-full text-gray p-2 outline-none text-left flex items-center gap-2'
      )}
    >
      {<Image src={filterIcon} alt="filter" />}
      <Datepicker
        value={props.value as any}
        onChange={handleValueChange}
        useRange={false}
        primaryColor={'emerald'}
        placeholder="Today"
        inputClassName="w-full rounded-md focus:ring-0 font-normal text-[#333333] focus-within:outline-none bg-transparent pr-7"
        toggleClassName=" sr-only"
      />
      <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[#10375C] -z-10" />
    </div>
  );
};

export default DateRangePicker;
