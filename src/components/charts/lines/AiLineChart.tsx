import { useDrawingArea } from "@mui/x-charts";
import { LineChart } from "@mui/x-charts/LineChart";

export function AiLinesChart() {
  const months = [
    new Date(2024, 0, 1),
    new Date(2024, 1, 1),
    new Date(2024, 2, 1),
    new Date(2024, 3, 1),
    new Date(2024, 4, 1),
    new Date(2024, 5, 1),
    new Date(2024, 6, 1),
    new Date(2024, 7, 1),
    new Date(2024, 8, 1),
    new Date(2024, 9, 1),
    new Date(2024, 10, 1),
    new Date(2024, 11, 1),
  ];
  const yLabels = [0, 1, 2, 3, 4, 5];
  const series1 = [6, 8.5, 4, 8.5, 7.5, 9, 8, 9.5, 7, 8, 9, 4.5];
  const series2 = [3, 4.5, 2, 3.5, 5.5, 10, 6, 8, 4, 5, 7, 3];
  const series3 = [4, 5.5, 6, 9.5, 4.5, 7, 5, 6, 7, 10, 4, 2.5];
  const series4 = [2, 2.5, 3, 7.5, 3.5, 8, 7, 8, 3, 6, 8, 2];

  return (
    // <div className="relative bg-linear-to-r from-red-500 via-[#50CD89] to-[#50CD89] p-4 rounded-lg">
    <LineChart
      yAxis={[
        {
          //   position: "right",
          min: 0,
          data: yLabels,
          valueFormatter: (value: string) => `${value}k`,
        },
      ]}
      slotProps={{ legend: { sx: { display: "none" } } }}
      xAxis={[
        {
          id: "Months",
          data: months,
          scaleType: "time",
          valueFormatter: (date) =>
            date.toLocaleString("default", { month: "short" }),
        },
      ]}
      series={[
        { data: series1, label: "Sales", color: "#137C43", area: true },
        { data: series2, label: "Revenue", color: "#756DCB" },
        { data: series3, label: "Revenue", color: "#CD7F32" },
        { data: series4, label: "Revenue", color: "#E70000" },
      ]}
      height={500}
      //   colors="#E70000"
      margin={{ left: 30, right: 30, top: 30, bottom: 50 }}
      grid={{ vertical: false, horizontal: true }}
      sx={{
        ".css-wpoyc1-MuiAreaElement-root": {
          fill: "url(#paint0_linear_45_2)",
        },
      }}
    >
      <Colorswitch />
    </LineChart>
    // </div>
  );
}
const Colorswitch = () => {
  const { top, height, bottom } = useDrawingArea();
  const svgHeight = top + bottom + height;

  return (
    <>
      <defs>
        <linearGradient
          id="paint0_linear_45_2"
          x1="300.25"
          y1="46.9999"
          x2="300.25"
          y2={`${svgHeight}px`}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.3" stopColor="#50CD89" stop-opacity="0.4" />
          <stop offset="0.9" stopColor="#E70000" stop-opacity="0.4" />
        </linearGradient>
      </defs>
    </>
  );
};
