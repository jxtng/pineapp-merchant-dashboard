import React, { ReactNode } from "react";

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
    <div className="px-7 pb-4 w-full border-[0.5px] max-h-[30rem] overflow-y-scroll font-manrope border-mid-green bg-white rounded-md">
      <div className="sticky top-0 bg-white z-10 flex flex-row items-start justify-between pb-2 pt-4">
        <p
          className={`text-2xl ${
            textColor ?? "text-black"
          } font-medium text-start`}
        >
          {title}
        </p>
        <button
          type="button"
          className={`font-normal justify-end flex flex-col text-base decoration-mid-green ${
            buttonColor ?? "text-mid-green"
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
