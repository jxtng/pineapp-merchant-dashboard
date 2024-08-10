function Toggle({ checked, onChange,label }: { checked: boolean; onChange: any, label?:string }) {
  return (
    <div>
      <p className="font-[500] my-4 text-[16px] leading-[24px] text-[#333333]">{label}</p>
      <div
        className={`relative rounded-full items-center w-12 h-6 transition-colors duration-300 ${
          checked ? "bg-[#008B4D]" : "bg-[#5E5E5E]"
        }`}
        onClick={onChange}
      >
        <div
          className={`absolute inset-y-0 left-0 w-6 h-6  rounded-full shadow-md transform transition-transform ${
            checked ? "translate-x-full bg-white" : "bg-[#333333]"
          }`}
        />
      </div>
    </div>
  );
}

export default Toggle;
