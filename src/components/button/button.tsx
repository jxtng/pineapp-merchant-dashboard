import { classNames } from "@/src/utils/function";
import Spinner from "../spinner";

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?:
    | "green"
    | "transparent"
    | "violet"
    | "red"
    | "fill-red"
    | "orange"
    | "black"
    | "light-green"
    | "mid-green";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
  // [x: string]: any;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  variant,
  size = "md",
  disabled,
  children,
  className,
  isLoading,
  loadingText,
  ...props
}) => {
  return (
    <button
      type={props.type ?? "button"}
      className={classNames(
        variant === "green"
          ? "bg-primary text-white not-disabled:hover:bg-primary-light border-none"
          : variant === "light-green"
            ? "bg-primary-light text-white not-disabled:hover:bg-primary border-none"
            : variant === "mid-green"
              ? "bg-primary text-white not-disabled:hover:bg-primary border-none"
              : variant === "transparent"
                ? "bg-transparent text-primary-light border border-primary-light not-disabled:hover:bg-primary not-disabled:hover:text-white"
                : variant === "violet"
                  ? "border border-primary bg-white text-[#712258]"
                  : variant === "red"
                    ? "border border-[#CD7F32] bg-white text-red-500 not-disabled:hover:bg-red-500 not-disabled:hover:text-white"
                    : variant === "black"
                      ? "border border-[#CD7F32] bg-neutral-800 text-red-500"
                      : variant === "orange"
                        ? "bg-[#F47A36] not-disabled:hover:bg-[#904c27]"
                        : variant === "fill-red"
                          ? "bg-red-500 text-white not-disabled:hover:bg-red-700 border-none"
                          : "bg-primary-light text-white not-disabled:hover:bg-primary border-none",
        "disabled:opacity-70 disabled:cursor-not-allowed",
        "font-medium whitespace-nowrap rounded-lg flex  items-center justify-center gap-2 text-center cursor-pointer transition-all",

        // sizes
        "px-4 py-2.5 text-sm md:text-base lg:text-lg",
        size === "sm" && "text-sm px-2 py-1.5 md:text-sm lg:text-sm",
        size === "lg" && "px-6 py-3",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner
            size={
              size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-6"
            }
          />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
};

export const AddButton: React.FC<ButtonProps> = ({
  disabled,
  onClick,
  children,
  className,
}) => {
  return (
    <button
      type="button"
      className={classNames(
        "rounded-md mb-2 flex-col flex items-end justify-end text-primary border-b-primary border-b hover:bg-primary-light/20 shadow-sm p-3 transition-colors duration-300",
        className
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export const OperatorButton: React.FC<ButtonProps> = ({
  variant,
  disabled,
  onClick,
  children,
}) => {
  const operatorClases = ` lg:w-[43px] h-[35px] w-[35px] rounded-md p3 lg:h-[48px]

${
  variant === "transparent"
    ? "text-primary bg-primary/27 border-none "
    : variant === "green"
      ? "text-white bg-primary border-none"
      : "text-neutral-800 bg-transparent border-none "
}
  `;
  return (
    <button
      type="button"
      className={operatorClases}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export const PlainButton = ({
  disabled,
  onClick,
  active,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}) => {
  return (
    <button
      className={` ${
        active
          ? "bg-primary-light hover:bg-primary text-white px-[40px] "
          : "bg-transparent text-text-neutral-800 px-[10px]"
      }  border-none font-medium lg:h-14 h-12 text-sm md:text-base lg:text-lg rounded-[8px] flex  items-center  justify-center flex-col text-center`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
