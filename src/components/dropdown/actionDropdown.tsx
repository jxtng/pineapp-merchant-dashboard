import { useState, useRef } from "react";
import { useOnClickOutside } from "@/src/hooks/useClickoutside";
import { RxCaretDown } from "react-icons/rx";
import { BsThreeDotsVertical } from "react-icons/bs";

type ActionDropdownProps = {
  options: {
    label: string;
    icon: JSX.Element;
    onClick: () => void;
  }[];
};

const ActionDropdown: React.FC<ActionDropdownProps> = ({ options }) => {
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(dropdownRef, () => setShowOptions(false));

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        title="Options"
        onClick={() => setShowOptions((prev) => !prev)}
        className="flex items-center gap-2"
      >
        <BsThreeDotsVertical className="text-black" />
      </button>
      {showOptions && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              className={`flex items-center gap-2 px-4 py-2.5 hover:bg-gray/10 w-full text-left ${
                index !== options.length - 1
                  ? "border-b border-mid-green/10"
                  : ""
              } ${index === 0 ? "rounded-t-md" : ""} ${
                index === options.length - 1 ? "rounded-b-md" : ""
              }`}
              onClick={() => {
                option.onClick();
                setShowOptions(false);
              }}
            >
              {option.icon}
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActionDropdown;
