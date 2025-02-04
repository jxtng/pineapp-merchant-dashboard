import { ReactNode, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { PlainButton, PrimaryButton } from "../../button/button";
import { classNames } from "@/src/utils/function";
import LegendItem from "./LegendItem";
import toast from "react-hot-toast";
import { useAtomValue } from "jotai";
import { businessNameAtom } from "@/src/store/uiAtoms";
import { saveAs } from "file-saver";

type Props = {
  children?: ReactNode;
  containerClass?: string;
  legends?: ReactNode;
  activeGraph?: string;
  setActiveGraph?: (x: string) => void;
  data?: Record<string, any>;
};

type RadioButtonProps = {
  value: "json" | "csv" | "png";
  checked: boolean;
  onChange: () => void;
  label: string;
};

const RadioButton = ({ value, checked, onChange, label }: RadioButtonProps) => (
  <label className="flex items-center gap-1 text-sm cursor-pointer">
    <input type="radio" value={value} checked={checked} onChange={onChange} />
    {label}
  </label>
);

function LineChartlayout({
  children,
  containerClass,
  legends,
  activeGraph,
  setActiveGraph,
  data,
}: Props) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const businessName = useAtomValue(businessNameAtom);
  const [downloadFormat, setDownloadFormat] = useState<"json" | "csv" | "png">(
    "png"
  );

  const handleDownload = (format: "json" | "csv" | "png") => {
    if (format === "png") {
      if (chartRef.current === null) {
        return;
      }

      setIsLoading(true);
      toPng(chartRef.current)
        .then((dataUrl) => {
          const link = document.createElement("a");
          link.download = "chart.png";
          link.href = dataUrl;
          link.click();
          toast.success("Your download should start now!");
        })
        .catch((err) => {
          console.error("Failed to download image", err);
          toast.error("Failed to download image");
        })
        .finally(() => {
          setIsLoading(false);
        });
      return;
    }

    if (!data || !activeGraph || !data[activeGraph]) return;

    const chartData = {
      sales: data[activeGraph]?.sales || Array(12).fill(0),
      revenue: data[activeGraph]?.revenue || Array(12).fill(0),
    };

    let fileContent;
    let fileType;
    let fileName;

    if (format === "json") {
      fileContent = JSON.stringify(chartData, null, 2);
      fileType = "application/json";
      fileName = "chart-data.json";
    } else {
      const csvRows = [
        ["Type", "Value"],
        ...chartData.sales.map((value: number) => ["Sales", value]),
        ...chartData.revenue.map((value: number) => ["Revenue", value]),
      ];
      fileContent = csvRows.map((row) => row.join(",")).join("\n");
      fileType = "text/csv";
      fileName = "chart-data.csv";
    }

    const blob = new Blob([fileContent], { type: fileType });
    saveAs(blob, fileName);
  };

  return (
    <div
      className={classNames(
        containerClass ?? "border-mid-green bg-white",
        "p-5 w-full space-y-5 border font-manrope  rounded-md"
      )}
    >
      <div className="flex gap-y-3 flex-col lg:flex-row items-start justify-between">
        <div className="flex flex-col gap-3 w-full">
          <p className="text-[25px] font-medium">Overview</p>
        </div>

        <div className="flex flex-row lg:flex-nowrap flex-wrap gap-3">
          <PlainButton
            active={activeGraph === "daily"}
            onClick={() => (setActiveGraph ? setActiveGraph("daily") : {})}
          >
            Daily
          </PlainButton>
          <PlainButton
            active={activeGraph === "weekly"}
            onClick={() => (setActiveGraph ? setActiveGraph("weekly") : {})}
          >
            Weekly
          </PlainButton>
          <PlainButton
            active={activeGraph === "monthly"}
            onClick={() => (setActiveGraph ? setActiveGraph("monthly") : {})}
          >
            Month
          </PlainButton>
          <PlainButton
            active={activeGraph === "yearly"}
            onClick={() => (setActiveGraph ? setActiveGraph("yearly") : {})}
          >
            Year
          </PlainButton>
          <PrimaryButton
            variant="transparent"
            onClick={() => handleDownload(downloadFormat)}
            disabled={isLoading}
          >
            {isLoading ? "Downloading..." : "Download"}
          </PrimaryButton>

          {data && (
            <div className="flex items-center gap-2">
              <RadioButton
                value="png"
                checked={downloadFormat === "png"}
                onChange={() => setDownloadFormat("png")}
                label="PNG"
              />
              <RadioButton
                value="json"
                checked={downloadFormat === "json"}
                onChange={() => setDownloadFormat("json")}
                label="JSON"
              />
              <RadioButton
                value="csv"
                checked={downloadFormat === "csv"}
                onChange={() => setDownloadFormat("csv")}
                label="CSV"
              />
            </div>
          )}
        </div>
      </div>

      {legends ?? (
        <div className="flex gap-4 flex-row">
          <LegendItem legendColor="bg-[#137C43]" text="Sales" />
          <LegendItem legendColor="bg-[#756DCB]" text="Revenue" />
        </div>
      )}

      {children}

      {downloadFormat === "png" && (
        <div className="absolute left-[-9999px] top-[-9999px]">
          <div ref={chartRef}>
            <div className="space-y-4 bg-white p-10 min-w-[1440px]">
              <p className="text-2xl font-medium capitalize">
                {activeGraph} Overview for {businessName}
              </p>
              {legends ?? (
                <div className="flex gap-4 flex-row">
                  <LegendItem legendColor="bg-[#137C43]" text="Sales" />
                  <LegendItem legendColor="bg-[#756DCB]" text="Revenue" />
                </div>
              )}
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LineChartlayout;
