"use client";
import { cn } from "@/lib/utils";
import { IconType } from "react-icons/lib";
import { LuLoaderCircle } from "react-icons/lu";

const _sizeClasses = {
  xs: "size-4",
  sm: "size-5",
  default: "size-7",
  lg: "size-10",
  xl: "size-12",
};

const sizeClasses = {
  ..._sizeClasses,
  icon: _sizeClasses.default,
};

type SpinnerProps = React.ComponentProps<IconType> & {
  size?: keyof typeof sizeClasses;
};

export const Spinner = ({
  size = "default",
  className,
  ...props
}: SpinnerProps) => {
  return (
    <LuLoaderCircle
      className={cn(
        "*:origin-center *:animate-spin",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
};
