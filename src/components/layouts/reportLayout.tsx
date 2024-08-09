import { ReactNode } from "react";
import { PrimaryButton } from "../button/button";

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
        <div className="flex lg:flex-row flex-col w-full items-start justify-center mb-5">
          <div className="flex flex-wrap whitespace-nowrap mb-3 w-full  gap-3 items-start">
            {headerLink?.map((reports: string, index) => (
              <button
                className={`font-[500]  text-[16px] leading-[24px] ${
                  reportOption === reports
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setReportOption(reports)}
              >
                {reports}
              </button>
            ))}
          </div>
          <div className="flex items-start justify-center lg:justify-end gap-3 ">
            <PrimaryButton variant="transparent"> today</PrimaryButton>
            <PrimaryButton>Generate Report</PrimaryButton>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

export default ReportLayout;
