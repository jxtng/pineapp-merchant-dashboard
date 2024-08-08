import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  setReportOption: (option: string) => void;
  headerLink?: string[];
  newOrder?: boolean;
  reportOption?:string
};

function ReportLayout({
  children,
reportOption,
  setReportOption,
  headerLink,
  newOrder,
}: Props) {
  return (
    <div>
      <div>
        <div className="flex flex-row w-full items-start justify-start">
          <div className="flex flex-wrap whitespace-nowrap mb-3  gap-3 items-start">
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
        </div>
      </div>
      {children}
    </div>
  );
}

export default ReportLayout;
