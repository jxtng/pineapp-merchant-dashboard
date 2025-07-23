import { stIcons } from "@/src/assets/icons";
import { classNames } from "@/src/utils/function";
import React from "react";

interface RatingProp {
  length?: number;
  className?: string;
  value?: number;
  onValueChange?: (value: number) => void;
}

const StarRating: React.FC<RatingProp> = ({
  length = 5,
  value,
  onValueChange,
}) => {
  return (
    <div className="ratings flex *:shrink-0">
      {Array.from({ length }, (_, ratingIndex) => (
        <button
          key={ratingIndex}
          type="button"
          className={classNames(
            "p-0.5 rounded-md *:transition-all *:duration-500",
            value && value > ratingIndex
              ? "text-yellowOrange"
              : "text-gray-400",
            onValueChange &&
              "[&>svg]:hover:text-yellowOrange/60 [&>svg]:hover:scale-125"
          )}
          onClick={() => {
            onValueChange?.(ratingIndex + 1);
          }}
          disabled={!onValueChange}
        >
          {stIcons["star"]()}
        </button>
      ))}
    </div>
  );
};

export const ratings = [
  {
    value: "NONE",
    bg: "bg-neutral-500 italic",
    fg: "text-neutral-800 italic",
  },
  { value: "POOR", bg: "bg-red-500", fg: "text-red-800" },
  {
    value: "FAIR",
    bg: "bg-amber-500",
    fg: "text-amber-800",
  },
  {
    value: "GOOD",
    bg: "bg-purple-500",
    fg: "text-purple-800",
  },
  {
    value: "VERY_GOOD",
    bg: "bg-blue-500",
    fg: "text-blue-800",
  },
  {
    value: "EXCELLENT",
    bg: "bg-primary-light",
    fg: "text-green",
  },
];

export default StarRating;
