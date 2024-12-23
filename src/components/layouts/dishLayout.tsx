import React, { ReactNode } from 'react';

interface DishLayoutProps {
  children?: ReactNode;
  title?: string | number;
  textColor?: string;
  buttonColor?: string;
  text: string;
}

const DishLayout: React.FC<DishLayoutProps> = ({
  children,
  title,
  textColor,
  buttonColor,
  text,
}) => {
  return (
    <div className="p-4 w-full border-[0.5px] font-manrope border-r-[#3D4142] border-r-[12px] border-[#008B4D] bg-[#fff] rounded-md">
      <div className="flex flex-row items-start justify-between my-4">
        <p
          className={`text-[25px] ${
            textColor ?? 'text-[#333333]'
          } font-[500] text-start leading-[37.5px]`}
        >
          {title}
        </p>
        <button
          className={`font-[400] justify-end flex flex-col text-[16px] decoration-[#008B4D] leeading-[21px] ${
            buttonColor ?? 'text-[#008B4D]'
          } text-end`}
        >
          {text}
        </button>
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default DishLayout;
