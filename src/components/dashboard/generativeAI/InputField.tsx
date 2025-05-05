interface InputFieldProps {
  id: string;
  label: string;
  type: "text" | "number" | "textarea";
  placeholder?: string;
  error?: string;
  touched?: boolean;
  value?: any;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const InputField = ({
  id,
  label,
  type,
  placeholder,
  error,
  touched,
  ...props
}: InputFieldProps) => {
  const baseInputClasses =
    "block w-full h-[65px] border border-opacity-50 border-[0.5px] border-gray bg-opacity-30 rounded-md rounded-lg lg:text-[14px] sm:text-[12px] px-3 py-2 text-gray-600 outline-none focus:border-primary transition duration-300 placeholder-gray-400 placeholder-opacity-50";

  const InputComponent = type === "textarea" ? "textarea" : "input";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-600 mb-2"
      >
        {label}
      </label>
      <InputComponent
        id={id}
        type={type === "textarea" ? undefined : type}
        placeholder={placeholder}
        className={baseInputClasses}
        {...props}
      />
      {touched && error && (
        <div className="text-red-500 text-sm mt-1">{error}</div>
      )}
    </div>
  );
};
