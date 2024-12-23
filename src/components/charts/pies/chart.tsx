import { styled } from "@mui/material/styles";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import * as React from "react";

const data = [
  { value: 5, label: "Confirmed" },
  { value: 10, label: "Awaited" },
  { value: 15, label: "Cancelled" },
  { value: 20, label: "Failed" },
];

const size = {
  width: 400,
  height: 400,
};

const StyledText = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 20,
  fontWeight: 500,
}));

function PieCenterLabel({ children }: { children: React.ReactNode }) {
  const { width, height, left, top } = useDrawingArea();
  return (
    <StyledText x={left + width / 2} y={top + height / 2}>
      {children}
    </StyledText>
  );
}

const customColors = ["#292C2D", "#CD7F32", "#A17D20", "#6E4C31"];

export default function PieChartWithCenterLabel() {
  return (
    <div className="flex flex-col w-full md:flex-row items-start md:items-center relative justify-start md:justify-center">
      <PieChart
        series={[{ data, innerRadius: 70, outerRadius: 120 }]}
        {...size}
        colors={customColors}
        slotProps={{
          legend: { hidden: true },
        }}
        // sx={{m:-2}}
      >
        <PieCenterLabel>Total: 192</PieCenterLabel>
      </PieChart>
      <div className=" space-y-4 gap-x-4 ">
        {data.map((item, index) => (
          <div key={index} style={{ display: "flex", alignItems: "center" }}>
            <div
              className="w-[28.18px] rounded-[100.66px] h-[10.07px] mr-[12px] "
              style={{
                backgroundColor: customColors[index],
              }}
            />
            <span className="text-[16px] font-[400] leading-[24px] text-[#333333]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
