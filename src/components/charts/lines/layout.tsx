import { ReactNode } from "react";
import { PlainButton, PrimaryButton } from "../../button/button";

type Props = {
  children?: ReactNode;
};

function LineChartlayout({ children }: Props) {
  return (
    <div className="p-5 w-full gap-5 border-[1px] font-manrope border-[#FD7634] bg-[#fff] rounded-md">
      <div className="flex gap-y-3 flex-col lg:flex-row items-start justify-between">
        <div className="flex  flex-col gap-3 w-full">
          <p className="text-[25px] font-[500] leading-[37.5px]">OverView</p>
          <div className="flex gap-4 flex-wrap  lg:flex-row">
            <div className="flex gap-2.5 flex-wrap items-center">
              <div className="w-[28.18px] h-[10.7px] rounded-[100.66px] bg-[#137C43]" />
              <p className="text-[16.11px] leading-[24.3px] font-[300] text-[#333333]">
                Sales
              </p>
            </div>
            <div className="flex gap-2.5 flex-wrap items-center">
              <div className="w-[28.18px] h-[10.7px] rounded-[100.66px] bg-[#756DCB]" />
              <p className="text-[16.11px] leading-[24.3px] font-[300] text-[#333333]">
                Revenue
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-row lg:flex-nowrap flex-wrap gap-3">
          <PlainButton active={true}>Monthly</PlainButton>
          <PlainButton active={false}>Daily</PlainButton>
          <PlainButton active={false}>Weekly</PlainButton>
          <PrimaryButton variant="transparent">Download</PrimaryButton>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default LineChartlayout;
