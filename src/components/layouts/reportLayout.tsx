import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";
import Select from "../select/select";

type Props = {
  children: ReactNode;
  setReportOption: (option: string) => void;
  headerLink?: string[];
  newOrder?: boolean;
  reportOption?: string;
};

function ReportLayout({
  children,
  reportOption,
  setReportOption,
  headerLink,
}: Props) {
  return (
    <div>
      <div>
        <div className="flex md:flex-row flex-col gap-8 w-full items-center justify-center mb-8">
          <div className="flex flex-wrap whitespace-nowrap w-full gap-3 items-center">
            {headerLink?.map((reports: string, index) => (
              <button
                type="button"
                className={`font-medium px-4 pb-3 rounded-[10px] shadow-sm text-base border-b  ${
                  reportOption === reports
                    ? "border-[#008B4D] text-[#008B4D]"
                    : "border-transparent"
                }`}
                key={index}
                onClick={() => setReportOption(reports)}
              >
                {reports}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center lg:justify-end gap-3 ">
            {/* <div className="w-full lg:w-fit">
              <Select
                variant="plain"
                placeholder="Today"
                options={[
                  { label: "Today", value: "available" },
                  { label: "Yesterday", value: "lowStock" },
                  { label: "Last week", value: "outOfStock" },
                  { label: "Last month", value: "category" },
                ]}
                name="filter"
                buttonClasses="!py-3.5"
              />
            </div> */}
            {/* <PrimaryButton>Generate Report</PrimaryButton> */}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

export default ReportLayout;
