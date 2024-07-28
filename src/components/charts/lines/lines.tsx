import { LineChart } from "@mui/x-charts/LineChart";

export function GridLinesChart() {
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
  const series1 = [2, 5.5, 2, 8.5, 1.5, 5, 3, 6.5, 7, 4, 9, 2];
  const series2 = [2, 7.5, 2, 3.5, 5.5, 9, 6, 8, 4, 5, 7, 3];

  return (
    // <div className="relative bg-gradient-to-r from-[#E70000] via-[#50CD89] to-[#50CD89] p-4 rounded-lg">
    <LineChart
      yAxis={[
        {
          //   position: "right",
          min: 0,
          data: yLabels,
          valueFormatter: (value) => `${value}k`,
        },
      ]}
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
        { data: series1, color: "#137C43" },
        { data: series2, color: "#756DCB" },
      ]}
      height={500}
      //   colors="#E70000"
      margin={{ left: 30, right: 30, top: 30, bottom: 50 }}
      grid={{ vertical: false, horizontal: true }}
    />
    // </div>
  );
}
