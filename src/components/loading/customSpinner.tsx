interface SpinnerProps {
  size?: "sm" | "md" | "lg";
}

export const CustomSpinner = ({ size = "md" }: SpinnerProps) => {
  const sizeClasses = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex justify-center items-center min-h-[200px]">
      <div className={`${sizeClasses[size]} animate-spin`}>
        <div className="h-full w-full border-4 border-[#008B4D] border-t-transparent rounded-full" />
      </div>
    </div>
  );
};
