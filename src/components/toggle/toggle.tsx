function Toggle({
  checked,
  onChange,
  label,
  className = "",
}: {
  checked: boolean;
  onChange: any;
  label?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <p className="font-medium my-4 text-base text-neutral-800">{label}</p>
      )}
      <button
        type="button"
        title="Toggle"
        className={`relative rounded-full items-center w-12 h-7 transition-colors duration-300 ${
          checked ? "bg-primary" : "bg-[#5E5E5E]"
        }`}
        onClick={onChange}
      >
        <div
          className={`absolute top-1 left-1 size-5 rounded-full shadow-md transform transition-transform ${
            checked ? "translate-x-full bg-white" : "bg-neutral-800"
          }`}
        />
      </button>
    </div>
  );
}

export default Toggle;
