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
            value && value > ratingIndex ? "text-yellowOrange" : "text-gray",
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

export default StarRating;
