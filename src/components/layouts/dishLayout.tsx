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
    <div className="px-7 py-2 w-full border-[0.5px] font-manrope border-mid-green bg-white rounded-md">
      <div className="flex flex-row items-start justify-between my-4">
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
