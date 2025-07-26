import { styled } from "@mui/material/styles";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import * as React from "react";
import { ReservationStatusCounts } from "@/schemas/reservation";

interface ChartProps {
  statusCounts?: ReservationStatusCounts;
}

const DEFAULT_DATA = [
  { value: 0, label: "Confirmed" },
  { value: 0, label: "Awaited" },
  { value: 0, label: "Cancelled" },
  { value: 0, label: "Failed" },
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

export default function PieChartWithCenterLabel({ statusCounts }: ChartProps) {
  // Create data array from statusCounts or use default
  const chartData = React.useMemo(() => {
    if (!statusCounts) return DEFAULT_DATA;

    return [
      { value: statusCounts.confirmed, label: "Confirmed" },
      { value: statusCounts.awaited, label: "Awaited" },
      { value: statusCounts.cancelled, label: "Cancelled" },
      { value: statusCounts.failed, label: "Failed" },
    ];
  }, [statusCounts]);

  // Calculate total
  const totalReservations = statusCounts?.total || 0;

  // Skip rendering pie chart if all values are 0
  const hasData = chartData.some((item) => item.value > 0);
  return (
    <div className="relative flex w-full flex-col items-start justify-start md:flex-row md:items-center md:justify-center">
      {hasData ? (
        <>
          <PieChart
            series={[{ data: chartData, innerRadius: 70, outerRadius: 120 }]}
            {...size}
            colors={customColors}
            slotProps={{
              legend: { sx: { display: "none" } },
            }}
          >
            <PieCenterLabel>Total: {totalReservations}</PieCenterLabel>
          </PieChart>
          <div className="space-y-4 gap-x-4">
            {chartData.map((item, index) => (
              <div
                key={index}
                style={{ display: "flex", alignItems: "center" }}
              >
                <div
                  className="mr-[12px] h-[10.07px] w-[28.18px] rounded-[100.66px]"
                  style={{
                    backgroundColor: customColors[index],
                  }}
                />
                <span className="text-[16px] leading-[24px] font-normal text-neutral-800">
                  {item.label}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex h-[200px] w-full items-center justify-center">
          <p className="text-gray-500">No reservation data available</p>
        </div>
      )}
    </div>
  );
}
