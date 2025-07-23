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
        className="block w-full border border-opacity-50 border-gray-400 bg-opacity-30 rounded-[10px] text-sm px-4 py-3 text-black outline-none focus:border-primary transition duration-300 placeholder-gray-400 placeholder-opacity-50"
        {...props}
      />
      {touched && error && (
        <div className="text-red-500 text-sm mt-1">{error}</div>
      )}
    </div>
  );
};
