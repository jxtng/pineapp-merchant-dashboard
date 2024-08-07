"use client";

import { GridLinesChart } from "../charts/lines/lines";
import CustomPieChart from "../charts/pies/chart";

type Props = {};

export const ReservationReports = (props: Props) => {
  return (
    <div>
      <div className="w-full flex justify-between gap-6">
        <div className="flex flex-col p-4  flex-1 h-[381px] rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <p className="text-[25px] font-[500] leading-[25.6px] whitespace-nowrap text-[#6E4C31] font-manrope">
            Total Reservation
          </p>
          <CustomPieChart />
        </div>
        <div className="flex p-4 h-[381px] flex-1 rounded-[10px] border-[1px] border-[#008B4D] bg-[#008B4D]/[4%]">
          <GridLinesChart height={320} />
        </div>
      </div>
    </div>
  );
};
