import { dayLabels } from "@/hooks/dashboardQueries/dashBoardQueries";
import { useDrawingArea } from "@mui/x-charts";
import { LineChart } from "@mui/x-charts/LineChart";
import LegacySpinner from "../../spinner";

export function GridLinesChart({
  height,
  data,
  activeGraph,
  isLoading,
}: {
  height?: number;
  activeGraph?: string;
  data?: Record<string, any>;
  isLoading?: boolean;
}) {
  const defaultSales = Array(12).fill(0);
  const defaultRevenue = Array(12).fill(0);

  // Get appropriate series data based on the activeGraph
  let series1 =
    activeGraph === "daily" && data?.daily?.sales
      ? data?.daily?.sales
      : activeGraph === "weekly" && data?.weekly?.sales
        ? data?.weekly?.sales
        : activeGraph === "monthly" && data?.monthly?.sales
          ? data?.monthly?.sales
          : activeGraph === "yearly" && data?.yearly?.sales
            ? data?.yearly?.sales
            : defaultSales;

  let series2 =
    activeGraph === "daily" && data?.daily?.revenue
      ? data?.daily?.revenue
      : activeGraph === "weekly" && data?.weekly?.revenue
        ? data?.weekly?.revenue
        : activeGraph === "monthly" && data?.monthly?.revenue
          ? data?.monthly?.revenue
          : activeGraph === "yearly" && data?.yearly?.revenue
            ? data?.yearly?.revenue
            : defaultRevenue;

  // Define xLabels
  let xLabels: string[] =
    activeGraph === "daily"
      ? dayLabels.slice(0, series1.length)
      : activeGraph === "weekly"
        ? ["Week 1", "Week 2", "Week 3", "Week 4"]
        : activeGraph === "monthly"
          ? Array.from({ length: 12 }, (_, i) => `Month ${i + 1}`) // Monthly graph needs 12 xLabels
          : activeGraph === "yearly"
            ? [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ]
            : [];

  // Truncate series to match xLabels
  series1 = series1.slice(0, xLabels.length);
  series2 = series2.slice(0, xLabels.length);

  const yLabels = [0, 1, 2, 3, 4, 5];

  return isLoading ? (
    <LegacySpinner />
  ) : (
    <LineChart
      yAxis={[
        {
          min: 0,
          data: yLabels,
          valueFormatter: (value: string) => `${value}k`,
        },
      ]}
      slotProps={{ legend: { sx: { display: "none" } } }}
      xAxis={[
        {
          data: xLabels,
          scaleType: activeGraph === "yearly" ? "band" : "band",
        },
      ]}
      series={[
        { data: series1, label: "Sales", color: "#137C43", area: true },
        { data: series2, label: "Revenue", color: "#756DCB" },
      ]}
      height={height ?? 500}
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
          <stop offset="0.3" stopColor="#50CD89" stopOpacity="0.4" />
          <stop offset="0.9" stopColor="#E70000" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </>
  );
};
