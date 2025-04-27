import Image from "next/image";

interface ViewModeSwitchProps {
  viewMode: "card" | "table";
  onViewModeChange: (mode: "card" | "table") => void;
  onClear?: () => void;
}

const ViewModeSwitch = ({
  viewMode,
  onViewModeChange,
  onClear,
}: ViewModeSwitchProps) => {
  const handleModeChange = (mode: "card" | "table") => {
    onViewModeChange(mode);
    onClear?.();
  };

  return (
    <div className="flex items-center border rounded-lg overflow-hidden">
      <button
        type="button"
        title="Switch to card view"
        onClick={() => handleModeChange("card")}
        className={`p-4 flex items-center justify-center transition-all ${
          viewMode === "card"
            ? "bg-[#E6F7EF] text-[#008B4D]"
            : "bg-white text-gray-400"
        }`}
      >
        <Image
          src="/icons/card-view-icon.svg"
          alt="Card View"
          width={20}
          height={20}
          style={{
            filter:
              viewMode === "card"
                ? "brightness(0) saturate(100%) invert(24%) sepia(92%) saturate(553%) hue-rotate(88deg) brightness(87%) contrast(85%)"
                : "invert(75%)",
          }}
          className="transition-all duration-300"
        />
      </button>
      <button
        type="button"
        title="Switch to table view"
        onClick={() => handleModeChange("table")}
        className={`p-4 flex items-center justify-center transition-all ${
          viewMode === "table"
            ? "bg-[#E6F7EF] text-[#008B4D]"
            : "bg-white text-gray-400"
        }`}
      >
        <Image
          src="/icons/table-view-icon.svg"
          alt="Table View"
          width={20}
          height={20}
          style={{
            filter:
              viewMode === "table"
                ? "brightness(0) saturate(100%) invert(24%) sepia(92%) saturate(553%) hue-rotate(88deg) brightness(87%) contrast(85%)"
                : "invert(75%)",
          }}
          className="transition-all duration-300 scale-125"
        />
      </button>
    </div>
  );
};

export default ViewModeSwitch;
