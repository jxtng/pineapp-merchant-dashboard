import { BarPlot } from "@mui/x-charts/BarChart";
import { ChartContainer } from "@mui/x-charts/ChartContainer";

interface TinyBarChartProps {
  uData?: number[];
  xLabels?: string[];
  barColor?: string;
}

const TinyBarChart: React.FC<TinyBarChartProps> = ({
  uData,
  xLabels,
  barColor = "#fff",
}) => {
  return (
    <ChartContainer
      width={75}
      height={70}
      margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
      series={[{ data: uData, label: "uv", type: "bar" }]}
      xAxis={[{ scaleType: "band", data: xLabels }]}
    >
      <BarPlot borderRadius={8} color={barColor}  />
    </ChartContainer>
  );
};

export default TinyBarChart;
